import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, RotateCw, Crop } from 'lucide-react';

export default function ImageUploader({ images, setImages }) {
  const [dragActive, setDragActive] = useState(false);
  const [editingImage, setEditingImage] = useState(null);
  const [rotation, setRotation] = useState(0);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files) => {
    const newImages = Array.from(files).slice(0, 4 - images.length);
    
    newImages.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setImages(prev => [...prev, {
            id: Date.now() + Math.random(),
            src: e.target.result,
            name: file.name,
            rotation: 0
          }]);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const removeImage = (id) => {
    setImages(prev => prev.filter(img => img.id !== id));
  };

  const rotateImage = (id) => {
    setImages(prev => prev.map(img => 
      img.id === id 
        ? { ...img, rotation: (img.rotation + 90) % 360 }
        : img
    ));
  };

  const onButtonClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="mb-8">
      <div className="text-lg font-bold mb-5 text-carbon uppercase border-l-4 border-burnt-orange pl-4">
        Inspección Visual de Subasta
      </div>

      {/* Zona de carga */}
      {images.length < 4 && (
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all ${
            dragActive 
              ? 'border-burnt-orange bg-orange-50' 
              : 'border-gray-300 hover:border-burnt-orange hover:bg-gray-50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleChange}
            className="hidden"
          />
          
          <Upload className="mx-auto mb-4 text-gray-400" size={48} />
          
          <p className="text-sm text-gray-600 mb-2">
            <span className="font-semibold text-burnt-orange cursor-pointer hover:underline" onClick={onButtonClick}>
              Haz clic para subir
            </span>
            {' '}o arrastra las imágenes aquí
          </p>
          
          <p className="text-xs text-gray-500">
            Máximo 4 imágenes • PNG, JPG hasta 10MB cada una
          </p>
          
          <p className="text-xs text-gray-400 mt-2">
            {images.length}/4 imágenes cargadas
          </p>
        </div>
      )}

      {/* Miniaturas */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {images.map((image) => (
            <div 
              key={image.id} 
              className="relative group bg-white rounded-lg border-2 border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all"
            >
              {/* Imagen */}
              <div className="aspect-square overflow-hidden bg-gray-100">
                <img
                  src={image.src}
                  alt={image.name}
                  className="w-full h-full object-cover transition-transform"
                  style={{ transform: `rotate(${image.rotation}deg)` }}
                />
              </div>

              {/* Controles */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => rotateImage(image.id)}
                  className="bg-white text-carbon p-2 rounded-full hover:bg-burnt-orange hover:text-white transition-colors"
                  title="Rotar 90°"
                >
                  <RotateCw size={16} />
                </button>
                
                <button
                  onClick={() => removeImage(image.id)}
                  className="bg-white text-red-600 p-2 rounded-full hover:bg-red-600 hover:text-white transition-colors"
                  title="Eliminar"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Nombre del archivo */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                <p className="text-xs text-white truncate">
                  {image.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Mensaje cuando está lleno */}
      {images.length === 4 && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
          <p className="text-sm text-green-800 flex items-center gap-2">
            <ImageIcon size={16} />
            <span>Máximo de imágenes alcanzado (4/4)</span>
          </p>
        </div>
      )}
    </div>
  );
}
