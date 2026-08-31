import type {
  AudioStream,
  FormatInfo,
  MediaInfo,
  SubtitleStream,
  VideoStream,
} from "./types.js";
import type {
  FFprobeFormat,
  FFprobeOutput,
  FFprobeStream,
} from "../ffmpeg/ffprobe.js";

export function parseMediaInfo(probe: FFprobeOutput): MediaInfo {
  if (!probe.format) {
    throw new Error("FFprobe did not return format information.");
  }

  const video: VideoStream[] = [];
  const audio: AudioStream[] = [];
  const subtitles: SubtitleStream[] = [];

  for (const stream of probe.streams) {
    switch (stream.codec_type) {
      case "video":
        video.push(parseVideoStream(stream));
        break;

      case "audio":
        audio.push(parseAudioStream(stream));
        break;

      case "subtitle":
        subtitles.push(parseSubtitleStream(stream));
        break;
    }
  }
  const bitrate = parseOptionalNumber(probe.format.bit_rate);
  return {
    format: parseFormat(probe.format),
    duration: parseNumber(probe.format.duration, "duration"),
    size: parseNumber(probe.format.size, "size"),
    ...(bitrate !== undefined && {
      bitrate,
    }),
    video,
    audio,
    subtitles,
  };
}

function parseFormat(format: FFprobeFormat): FormatInfo {
  if (!format.format_name) {
    throw new Error("FFprobe did not return a format name.");
  }

  return {
    name: format.format_name,
    longName: format.format_long_name ?? format.format_name,
  };
}

function parseVideoStream(stream: FFprobeStream): VideoStream {
  if (
    !stream.codec_name ||
    stream.width === undefined ||
    stream.height === undefined
  ) {
    throw new Error(`Invalid video stream at index ${stream.index}.`);
  }

  const frameRate = parseFrameRate(
    stream.avg_frame_rate ?? stream.r_frame_rate,
  );
  const bitrate = parseOptionalNumber(stream.bit_rate);
  return {
    index: stream.index,
    codec: stream.codec_name,
    width: stream.width,
    height: stream.height,
    ...(stream.codec_long_name !== undefined && {
      codecLongName: stream.codec_long_name,
    }),
    ...(frameRate !== undefined && {
      frameRate,
    }),
    ...(bitrate !== undefined && {
      bitrate,
    }),
    ...(stream.pix_fmt !== undefined && {
      pixelFormat: stream.pix_fmt,
    }),
    tags: stream.tags ?? {},
    disposition: parseDisposition(stream.disposition),
  };
}

function parseAudioStream(stream: FFprobeStream): AudioStream {
  if (!stream.codec_name) {
    throw new Error(`Invalid audio stream at index ${stream.index}.`);
  }
  const bitrate = parseOptionalNumber(stream.bit_rate);
  const sampleRate = parseOptionalNumber(stream.sample_rate);

  return {
    index: stream.index,
    codec: stream.codec_name,
    ...(stream.codec_long_name !== undefined && {
      codecLongName: stream.codec_long_name,
    }),
    ...(bitrate !== undefined && {
      bitrate,
    }),
    ...(sampleRate !== undefined && {
      sampleRate,
    }),
    ...(stream.channels !== undefined && {
      channels: stream.channels,
    }),
    ...(stream.channel_layout !== undefined && {
      channelLayout: stream.channel_layout,
    }),
    ...(stream.tags?.language !== undefined && {
      language: stream.tags.language,
    }),
    ...(stream.tags?.title !== undefined && {
      title: stream.tags.title,
    }),
    tags: stream.tags ?? {},
    disposition: parseDisposition(stream.disposition),
  };
}

function parseSubtitleStream(stream: FFprobeStream): SubtitleStream {
  if (!stream.codec_name) {
    throw new Error(`Invalid subtitle stream at index ${stream.index}.`);
  }

  return {
    index: stream.index,
    codec: stream.codec_name,
    ...(stream.codec_long_name !== undefined && {
      codecLongName: stream.codec_long_name,
    }),
    ...(stream.tags?.language !== undefined && {
      language: stream.tags.language,
    }),
    ...(stream.tags?.title !== undefined && {
      title: stream.tags.title,
    }),
    tags: stream.tags ?? {},
    disposition: parseDisposition(stream.disposition),
  };
}

function parseDisposition(disposition: Record<string, number> | undefined) {
  return {
    default: disposition?.default === 1,
    forced: disposition?.forced === 1,
  };
}

function parseNumber(value: string | undefined, field: string): number {
  if (value === undefined) {
    throw new Error(`FFprobe did not return ${field}.`);
  }

  const parsed = Number(value);

  if (!Number.isFinite(parsed)) {
    throw new Error(`Invalid ${field} returned by FFprobe: ${value}`);
  }

  return parsed;
}

function parseOptionalNumber(value: string | undefined): number | undefined {
  if (value === undefined) {
    return undefined;
  }

  const parsed = Number(value);

  return Number.isFinite(parsed) ? parsed : undefined;
}

function parseFrameRate(value: string | undefined): number | undefined {
  if (!value) {
    return undefined;
  }

  if (!value.includes("/")) {
    const frameRate = Number(value);
    return Number.isFinite(frameRate) ? frameRate : undefined;
  }

  const parts = value.split("/");

  if (parts.length !== 2) {
    return undefined;
  }

  const numerator = Number(parts[0]);
  const denominator = Number(parts[1]);

  if (
    !Number.isFinite(numerator) ||
    !Number.isFinite(denominator) ||
    denominator === 0
  ) {
    return undefined;
  }

  return numerator / denominator;
}
