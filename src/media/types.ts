export interface MediaInfo {
  format: FormatInfo;
  duration: number;
  size: number;
  bitrate?: number;

  video: VideoStream[];
  audio: AudioStream[];
  subtitles: SubtitleStream[];
}

export interface FormatInfo {
  name: string;
  longName: string;
}

export interface VideoStream {
  index: number;
  codec: string;
  codecLongName?: string;

  width: number;
  height: number;

  frameRate?: number;
  bitrate?: number;
  pixelFormat?: string;

  tags: Record<string, string>;
  disposition: StreamDisposition;
}

export interface AudioStream {
  index: number;
  codec: string;
  codecLongName?: string;

  bitrate?: number;
  sampleRate?: number;
  channels?: number;
  channelLayout?: string;

  language?: string;
  title?: string;

  tags: Record<string, string>;
  disposition: StreamDisposition;
}

export interface SubtitleStream {
  index: number;
  codec: string;
  codecLongName?: string;

  language?: string;
  title?: string;

  tags: Record<string, string>;
  disposition: StreamDisposition;
}

export interface StreamDisposition {
  default: boolean;
  forced: boolean;
}
