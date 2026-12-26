"use client";

import { ExternalLink, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type Props = { id: string; title: string; channel: string; seconds: number; amharic: boolean; note: string; order: number };

const length = (s: number) => {
  const m = Math.max(1, Math.round(s / 60));
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
};

/**
 * Shows a thumbnail first and loads YouTube's player only on click, which
 * saves a lot of data on a phone connection. Uses the no-cookie domain.
 */
export function VideoPlayer({ id, title, channel, seconds, amharic, note, order }: Props) {
  const [playing, setPlaying] = useState(false);
  return (
    <li className="grid gap-4 border-t py-6 first:border-t-0 first:pt-0 sm:grid-cols-[minmax(0,18rem)_1fr] has-[iframe]:grid-cols-1">
      <div className="bg-raised relative aspect-video overflow-hidden rounded-lg">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="size-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group size-full" aria-label={`Play ${title}`}>
            <Image src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" width={320} height={180} loading="lazy" className="size-full object-cover" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="bg-marigold text-on-marigold grid size-14 place-items-center rounded-full transition-transform group-hover:scale-105">
                <Play className="size-6 translate-x-0.5 fill-current" aria-hidden />
              </span>
            </span>
          </button>
        )}
      </div>
      <div>
        <h3 className="text-lg leading-snug">
          {order}. {title}
        </h3>
        <p className="text-soft mt-1 text-[0.95rem]">
          {channel}, {length(seconds)}{amharic && ", in Amharic"}
        </p>
        <p className="mt-2">{note}</p>
        <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer" className="link text-soft mt-2 inline-flex min-h-8 items-center gap-1 text-[0.95rem]">
          Open on YouTube <ExternalLink className="size-3.5" aria-hidden />
        </a>
      </div>
    </li>
  );
}
