export enum MediaType {
  AUDIO = 'audio',
  VOICE = 'voice',
  VIDEO_NOTE = 'video_note',
  VIDEO = 'video',
  PHOTO = 'photo',
  DOCUMENT = 'document',
}

export enum FormatStyle {
  PLAIN = 'plain',
  FILE = 'file',
  QUOTE = 'quote',
  EXPANDABLE_QUOTE = 'expandable_quote',
}

export enum ChatState {
  DISABLED,
  BANNED,
}

export enum Mode {
  TRANSCRIBE,
  TRANSLATE,
  IGNORE,
}

export enum SilencedError {
  RATE_LIMIT = 'rate_limit',
  DOWNLOAD_ERROR = 'download_error',
  PROCESSING_ERROR = 'processing_error',
  FILE_TOO_BIG = 'file_too_big',
  AUDIO_TOO_LONG = 'audio_too_long',
  UNSUPPORTED_FORMAT = 'unsupported_format',
  SPEECH_NOT_DETECTED = 'speech_not_detected',
}
