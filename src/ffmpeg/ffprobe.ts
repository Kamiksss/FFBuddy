import { execa } from 'execa';

export interface FFprobeFormat {
    filename?: string;
    format_name?: string;
    format_long_name?: string;
    duration?: string;
    size?: string;
    bit_rate?: string;
}

export interface FFprobeStream {
    index: number;
    codec_name?: string;
    codec_long_name?: string;
    codec_type: "video" | "audio" | "subtitle" | string;

    width?: string
    height?: string
    pix_fmt?: string
    r_frame_rate?: string
    avg_frame_rate?: string;

    bit_rate?: string;
    sample_rate?: string;
    channels: string;
    channel_layout?: string;

    tags?: Record<string,string>
    disposition?: Record<string, number>
}

export interface FFprobeOutput {
    streams: FFprobeStream[];
    format?: FFprobeFormat;
}

export async function probe(filePath: string): Promise<FFprobeOutput> {
    const { stdout } = await execa("ffprobe",[
        "-v",
        "quiet",
        "-print_format",
        "json",
        "-show_format",
        "-show_streams",
        filePath,
    ]);

    return JSON.parse(stdout) as FFprobeOutput
}