import { useState, useCallback, useRef } from "react";
import Cropper from "react-easy-crop";
import type { Area } from "react-easy-crop";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { ArrowLeft, Loader2, Upload, Camera, CheckCircle2, Crop, Trash2 } from "lucide-react";

async function getCroppedImg(imageSrc: string, pixelCrop: Area): Promise<Blob> {
  const image = await new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = imageSrc;
  });

  const canvas = document.createElement("canvas");
  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;
  const ctx = canvas.getContext("2d")!;

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    pixelCrop.width,
    pixelCrop.height,
  );

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Canvas is empty"))), "image/jpeg", 0.92)
  );
}

interface Step7PhotoProps {
  currentPhotoUrl?: string | null;
  onNext: (photoUrl: string | null) => void;
  onPrev: () => void;
  isLoading?: boolean;
}

const MAX_SIZE_MB = 5;
const MAX_BYTES = MAX_SIZE_MB * 1024 * 1024;

export function Step7Photo({ currentPhotoUrl, onNext, onPrev, isLoading }: Step7PhotoProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [croppedBlob, setCroppedBlob] = useState<Blob | null>(null);
  const [croppedPreview, setCroppedPreview] = useState<string | null>(currentPhotoUrl ?? null);
  const [cropDialogOpen, setCropDialogOpen] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [uploaded, setUploaded] = useState(!!currentPhotoUrl);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(currentPhotoUrl ?? null);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFileError("Only image files are allowed (JPG, PNG, WebP, etc.)");
      return;
    }
    if (file.size > MAX_BYTES) {
      setFileError(`File is too large. Maximum size is ${MAX_SIZE_MB} MB.`);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImageSrc(reader.result as string);
      setCropDialogOpen(true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const onCropComplete = useCallback((_: Area, pixels: Area) => {
    setCroppedAreaPixels(pixels);
  }, []);

  const handleApplyCrop = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    try {
      const blob = await getCroppedImg(imageSrc, croppedAreaPixels);
      const previewUrl = URL.createObjectURL(blob);
      setCroppedBlob(blob);
      setCroppedPreview(previewUrl);
      setUploaded(false);
      setCropDialogOpen(false);
    } catch {
      setFileError("Could not process the image. Please try another file.");
    }
  };

  const handleUpload = async () => {
    if (!croppedBlob) return;
    setUploadLoading(true);
    setFileError(null);
    try {
      const token = localStorage.getItem("jm_token");
      const formData = new FormData();
      formData.append("photo", croppedBlob, "profile.jpg");

      const response = await fetch("/api/users/me/photo", {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data?.error ?? "Upload failed. Please try again.");
      }

      const data = await response.json();
      setUploadedUrl(data.photoUrl);
      setUploaded(true);
    } catch (err) {
      setFileError(err instanceof Error ? err.message : "Upload failed. Please try again.");
    } finally {
      setUploadLoading(false);
    }
  };

  const handleRemove = () => {
    setImageSrc(null);
    setCroppedBlob(null);
    setCroppedPreview(null);
    setUploaded(false);
    setUploadedUrl(null);
  };

  const handleFinish = () => {
    onNext(uploadedUrl);
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <p className="text-sm text-muted-foreground">
          A profile photo increases your chances of finding a match by 3×.
        </p>
        <p className="text-xs text-muted-foreground">
          Accepted formats: JPG, PNG, WebP — Maximum {MAX_SIZE_MB} MB
        </p>
      </div>

      <div className="flex flex-col items-center gap-4">
        {croppedPreview ? (
          <div className="relative group">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-primary/20 shadow-lg">
              <img
                src={croppedPreview}
                alt="Profile preview"
                className="w-full h-full object-cover"
              />
            </div>
            {uploaded && (
              <div className="absolute -bottom-1 -right-1 bg-green-500 text-white rounded-full p-1.5 shadow">
                <CheckCircle2 className="h-4 w-4" />
              </div>
            )}
          </div>
        ) : (
          <div
            className="w-48 h-48 rounded-full border-2 border-dashed border-border flex flex-col items-center justify-center gap-2 bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <Camera className="h-10 w-10 text-muted-foreground" />
            <span className="text-xs text-muted-foreground text-center px-4">Click to upload photo</span>
          </div>
        )}

        {fileError && (
          <p className="text-sm text-destructive text-center max-w-xs">{fileError}</p>
        )}

        <div className="flex gap-3 flex-wrap justify-center">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="mr-2 h-4 w-4" />
            {croppedPreview ? "Change Photo" : "Select Photo"}
          </Button>

          {croppedPreview && !uploaded && (
            <>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => imageSrc && setCropDialogOpen(true)}
                disabled={!imageSrc}
              >
                <Crop className="mr-2 h-4 w-4" /> Re-crop
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={handleUpload}
                disabled={uploadLoading}
              >
                {uploadLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="mr-2 h-4 w-4" />
                )}
                Upload Photo
              </Button>
            </>
          )}

          {uploaded && (
            <p className="text-sm text-green-600 font-medium flex items-center gap-1">
              <CheckCircle2 className="h-4 w-4" /> Photo uploaded successfully
            </p>
          )}

          {croppedPreview && (
            <Button type="button" variant="ghost" size="sm" onClick={handleRemove} className="text-destructive hover:text-destructive">
              <Trash2 className="mr-2 h-4 w-4" /> Remove
            </Button>
          )}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onFileChange}
      />

      <Dialog open={cropDialogOpen} onOpenChange={setCropDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Crop Your Photo</DialogTitle>
          </DialogHeader>
          <div className="relative h-72 bg-muted rounded-lg overflow-hidden">
            {imageSrc && (
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            )}
          </div>
          <div className="space-y-2 pt-2">
            <label className="text-sm font-medium text-muted-foreground">Zoom</label>
            <Slider
              min={1}
              max={3}
              step={0.01}
              value={[zoom]}
              onValueChange={([val]) => setZoom(val)}
            />
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setCropDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleApplyCrop}>Apply Crop</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="outline" className="h-11 px-6" onClick={onPrev}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Previous
        </Button>
        <Button
          type="button"
          className="h-11 flex-1"
          onClick={handleFinish}
          disabled={isLoading}
        >
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          {uploaded ? "Complete Profile 🎉" : "Skip & Complete Later"}
        </Button>
      </div>
    </div>
  );
}
