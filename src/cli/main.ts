import { Command } from 'commander';
import packageJson from "../../package.json" with { type: "json" };
import registerInspectCommand from '../commands/inspect.js';
const program = new Command();

program
    .name("ffbuddy")
    .description("A user-friendly CLI wrapper around FFmpeg")
    .version(packageJson.version)

registerInspectCommand(program);

export function main(): void {
    program.parse();
}