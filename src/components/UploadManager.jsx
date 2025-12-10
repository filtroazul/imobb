import React, { useState, useRef } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Upload, X, Image, Video, File } from 'lucide-react'
import supabase from '../supabase'

const UploadManager = ({ onUploadComplete }) => {
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState({})
  const fileInputRef = useRef(null)

  const handleFileSelect = (event) => {
    const selectedFiles = Array.from(event.target.files)
    const validFiles = selectedFiles.filter(file => {
      const isImage = file.type.startsWith('image/')
      const isVideo = file.type.startsWith('video/')
      const maxSize = isVideo ? 100 * 1024 * 1024 : 10 * 1024 * 1024 // 100MB para vídeo, 10MB para imagem
      
      if (!isImage && !isVideo) {
        alert(`Arquivo ${file.name} não é uma imagem ou vídeo válido.`)
        return false
      }
      
      if (file.size > maxSize) {
        alert(`Arquivo ${file.name} é muito grande. Máximo: ${isVideo ? '100MB' : '10MB'}`)
        return false
      }
      
      return true
    })

    setFiles(prev => [...prev, ...validFiles.map(file => ({
      file,
      id: Date.now() + Math.random(),
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      type: file.type.startsWith('image/') ? 'image' : 'video'
    }))])
  }

  const removeFile = (id) => {
    setFiles(prev => {
      const fileToRemove = prev.find(f => f.id === id)
      if (fileToRemove && fileToRemove.preview) {
        URL.revokeObjectURL(fileToRemove.preview)
      }
      return prev.filter(f => f.id !== id)
    })
  }

  const uploadFiles = async () => {
    if (files.length === 0) return

    setUploading(true)
    const uploadedFiles = []

    for (const fileData of files) {
      try {
        setUploadProgress(prev => ({ ...prev, [fileData.id]: 0 }))

        // Gerar nome único para o arquivo
        const fileExt = fileData.file.name.split('.').pop()
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
        
        // Definir o caminho do bucket baseado no tipo
        const bucketPath = fileData.type === 'image' ? 'images' : 'videos'
        const filePath = `${bucketPath}/${fileName}`

        // Upload para o Supabase Storage
        const { data, error } = await supabase.storage
          .from('imoveis') // Nome do bucket - você precisa criar este bucket no Supabase
          .upload(filePath, fileData.file, {
            cacheControl: '3600',
            upsert: false
          })

        if (error) {
          throw error
        }

        // Obter URL pública do arquivo
        const { data: { publicUrl } } = supabase.storage
          .from('imoveis')
          .getPublicUrl(filePath)

        uploadedFiles.push({
          filename: fileName,
          originalName: fileData.file.name,
          type: fileData.type,
          url: publicUrl,
          path: filePath,
          size: fileData.file.size
        })

        setUploadProgress(prev => ({ ...prev, [fileData.id]: 100 }))
      } catch (error) {
        console.error('Erro no upload:', error)
        alert(`Erro ao fazer upload de ${fileData.file.name}: ${error.message}`)
      }
    }

    setUploading(false)
    setFiles([])
    setUploadProgress({})
    
    if (onUploadComplete && uploadedFiles.length > 0) {
      onUploadComplete(uploadedFiles)
    }
  }

  const getFileIcon = (type) => {
    if (type === 'image') return <Image className="h-6 w-6" />
    if (type === 'video') return <Video className="h-6 w-6" />
    return <File className="h-6 w-6" />
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Upload de Imagens e Vídeos
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Área de drop */}
        <div
          className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors cursor-pointer"
          onClick={() => fileInputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault()
            e.currentTarget.classList.add('border-blue-500')
          }}
          onDragLeave={(e) => {
            e.preventDefault()
            e.currentTarget.classList.remove('border-blue-500')
          }}
          onDrop={(e) => {
            e.preventDefault()
            e.currentTarget.classList.remove('border-blue-500')
            const droppedFiles = Array.from(e.dataTransfer.files)
            handleFileSelect({ target: { files: droppedFiles } })
          }}
        >
          <Upload className="h-12 w-12 mx-auto mb-4 text-gray-400" />
          <p className="text-lg font-medium text-gray-700 mb-2">
            Clique ou arraste arquivos aqui
          </p>
          <p className="text-sm text-gray-500">
            Imagens (até 10MB) e Vídeos (até 100MB)
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          onChange={handleFileSelect}
          className="hidden"
        />

        {/* Lista de arquivos */}
        {files.length > 0 && (
          <div className="space-y-2">
            <h3 className="font-medium">Arquivos selecionados:</h3>
            {files.map((fileData) => (
              <div key={fileData.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                {fileData.preview ? (
                  <img
                    src={fileData.preview}
                    alt={fileData.file.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                ) : (
                  <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center">
                    {getFileIcon(fileData.type)}
                  </div>
                )}
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{fileData.file.name}</p>
                  <p className="text-xs text-gray-500">
                    {(fileData.file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                  {uploadProgress[fileData.id] !== undefined && (
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress[fileData.id]}%` }}
                      ></div>
                    </div>
                  )}
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(fileData.id)}
                  disabled={uploading}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Botões de ação */}
        {files.length > 0 && (
          <div className="flex gap-2">
            <Button
              onClick={uploadFiles}
              disabled={uploading}
              className="flex-1"
            >
              {uploading ? 'Fazendo Upload...' : `Upload ${files.length} arquivo(s)`}
            </Button>
            <Button
              variant="outline"
              onClick={() => setFiles([])}
              disabled={uploading}
            >
              Limpar
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default UploadManager
