import type {
  AudioStream,
  MediaInfo,
  SubtitleStream,
  VideoStream,
} from "./types.js";

export function formatMediaInfo(info: MediaInfo): string {
  const sections = [
    formatFileInfo(info),
    ...formatVideo(info.video),
    ...formatAudio(info.audio),
    ...formatSubtitles(info.subtitles),
  ];

  return sections.join("\n\n");
}

function formatFileInfo(info: MediaInfo) {
  return [
    "File",
    `   Format:    ${info.format.longName}`,
    `   Duration:  ${formatDuration(info.duration)}`,
    `   Size:      ${formatBytes(info.size)}`,
    ...(info.bitrate !== undefined
      ? [`   Bitrate:   ${formatBitrate(info.bitrate)}`]
      : []),
  ].join("\n");
}

function formatVideo(video: VideoStream[]): string[] {
  if (video.length === 0) return [];

  return video.map((stream, index) => {
    return [
      index === 0 ? "Video" : "",
      `   #${index + 1}`,
      `    Codec Type:    ${stream.codec}`,
      ...(stream.codecLongName !== undefined
        ? [`    Codec Name:   ${stream.codecLongName}`]
        : []),
      `    Resolution: ${stream.width}x${stream.height}`,
      ...(stream.frameRate !== undefined
        ? [`    Frame rate:     ${stream.frameRate.toFixed(3)} fps`]
        : []),
      ...(stream.bitrate !== undefined
        ? [`    Bitrate:     ${formatBitrate(stream.bitrate)}`]
        : []),
      ...(stream.pixelFormat !== undefined
        ? [`    Pixel format: ${stream.pixelFormat}`]
        : []),
    ]
      .filter(Boolean)
      .join("\n");
  });
}

function formatAudio(audio:AudioStream[]):string[] {
    if(audio.length ===0) return [];

   return audio.map((stream, index) => {
    const language = formatLanguage(stream.language);
    const title = stream.title;

       const label = title && language ? `${title} (${language})` : title ?? (language ? `(${language})` : `Audio ${index+1}`)

    return [
      index === 0 ? "Audio" : "",
      `  #${index + 1}  ${label}${formatDisposition(stream)}`,
      `    Codec:        ${stream.codec}`,
      ...(stream.bitrate !== undefined
        ? [`    Bitrate:      ${formatBitrate(stream.bitrate)}`]
        : []),
      ...(stream.channelLayout !== undefined
        ? [`    Channels:     ${stream.channelLayout}`]
        : stream.channels !== undefined
          ? [`    Channels:     ${stream.channels}`]
          : []),
      ...(stream.sampleRate !== undefined
        ? [`    Sample rate:  ${formatSampleRate(stream.sampleRate)}`]
        : []),
    ].filter(Boolean).join("\n");
  });
}

function formatSubtitles(subtitles: SubtitleStream[]): string[] {
  if (subtitles.length === 0) {
    return [];
  }

  return subtitles.map((stream, index) => {
    const language = formatLanguage(stream.language);
    const title = stream.title;

    // const label = title ?? language ?? `Subtitle ${index + 1}`;

    const label = title && language ? `${title} (${language})` : title ?? (language ? `(${language})` : `Subtitle ${index+1}`)

    return [
      index === 0 ? "Subtitles" : "",
      `  #${index + 1}  ${label}${formatDisposition(stream)}`,
    ].filter(Boolean).join("\n");
  });
}

function formatDisposition(
  stream: AudioStream | SubtitleStream,
): string {
  const flags: string[] = [];

  if (stream.disposition.default) {
    flags.push("default");
  }

  if (stream.disposition.forced) {
    flags.push("forced");
  }

  return flags.length > 0 ? ` [${flags.join(", ")}]` : "";
}

function formatDuration(seconds: number): string {
    const totalSeconds = Math.round(seconds);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const remainingSeconds = totalSeconds % 60;

    return `${hours.toString().padStart(2,"0")}:${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2,'0')}`
}

function formatBytes(bytes:number): string {
    const units = ["B", "KB", "MB","GB", "TB" ];
    let value = bytes
    let unitIndex = 0;

    while(value >= 1024 && unitIndex < units.length - 1){
        value /= 1024;
        unitIndex++;
    }
    
    return `${value.toFixed(2)} ${units[unitIndex]}`;
}

function formatBitrate(bitsPerSecond:number) {
    if (bitsPerSecond < 1_000) {
        return `${bitsPerSecond} bps`;
    }
    if (bitsPerSecond < 1_000_000) {
    return `${(bitsPerSecond / 1_000).toFixed(0)} kbps`;
  }

  return `${(bitsPerSecond / 1_000_000).toFixed(2)} Mbps`;
}

function formatSampleRate(sampleRate: number): string {
  return `${sampleRate / 1_000} kHz`;
}

function formatLanguage(language: string | undefined): string | undefined {
  if (language === undefined || 'und') {
    return undefined;
  }

  const languages: Record<string, string> = {
    eng: "English",
    spa: "Spanish",
    pol: "Polish",
    deu: "German",
    fra: "French",
    ita: "Italian",
    jpn: "Japanese",
    kor: "Korean",
    por: "Portuguese",
    rus: "Russian",
    zho: "Chinese",
  };

  return languages[language.toLowerCase()] ?? language;
}