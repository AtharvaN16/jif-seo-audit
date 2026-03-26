export default function ImgPlaceholder({ label, height = 180 }: { label: string; height?: number }) {
  return (
    <div className="img-placeholder" style={{ height }}>
      {label}
    </div>
  )
}
