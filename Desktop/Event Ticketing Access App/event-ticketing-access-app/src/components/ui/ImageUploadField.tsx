"use client";

import Avatar from "@mui/material/Avatar";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { ImagePlus } from "lucide-react";
import { useRef, useState } from "react";
import { FormField } from "./FormField";

export type ImageUploadFieldProps = {
  label: string;
  value: string;
  onChange: (dataUrl: string) => void;
  helperText?: string;
};

const MAX_BYTES = 1024 * 1024;

/** Optional image picker stored as a data URL in the prototype onboarding state. */
export function ImageUploadField({
  label,
  value,
  onChange,
  helperText = "PNG or JPG up to 1 MB. Stored locally for this prototype.",
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  function handleFile(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("Image must be 1 MB or smaller.");
      return;
    }

    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") onChange(reader.result);
    };
    reader.onerror = () => setError("We couldn't read that image. Try another file.");
    reader.readAsDataURL(file);
  }

  return (
    <FormField label={label} hint={helperText} error={error ?? undefined}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Avatar
          src={value || undefined}
          alt=""
          variant="rounded"
          sx={{ width: 56, height: 56, bgcolor: "primarySoft", color: "primary.main" }}
        >
          <ImagePlus size={22} />
        </Avatar>
        <Box>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(event) => handleFile(event.target.files?.[0])}
          />
          <Button
            type="button"
            variant="outlined"
            size="small"
            onClick={() => inputRef.current?.click()}
          >
            {value ? "Change image" : "Upload image"}
          </Button>
          {value ? (
            <Button
              type="button"
              size="small"
              color="inherit"
              onClick={() => {
                onChange("");
                if (inputRef.current) inputRef.current.value = "";
              }}
            >
              Remove
            </Button>
          ) : null}
        </Box>
      </Stack>
      {error ? (
        <Alert severity="error" sx={{ mt: 1 }}>
          {error}
        </Alert>
      ) : null}
    </FormField>
  );
}
