// components/NewsCard.tsx

"use client"
type NewsCardProps = {
  title: string;
  description?: string | null;
  image?: string | null;
  source?: string | null;
  publishedAt?: string;
  url?: string;
};

export default function NewsCard({
  title,
  description,
  image,
  source,
  publishedAt,
  url
}: NewsCardProps) {
  return (
    <article className="max-w-xs border border-gray-500 min-w-[400px]">
      {image && (
        <img
          src={image}
          alt={title}
          width={300}
          height={180}
        />
      )}

      <h2 className="text-xl font-bold">{title.slice(0,50)}...</h2>

      {description && <p className="text-[13px] text-gray-500">{description}</p>}

      {source && <p>منبع: {source}</p>}

      {publishedAt && (
        <time dateTime={publishedAt} className="text-[13px]">
         date: {new Date(publishedAt).toLocaleDateString("fa-IR")}
        </time>
      )}

      {url && (
        <a href={url} target="_blank" rel="noopener noreferrer">
          مشاهده خبر
        </a>
      )}
    </article>
  );
}
