import type { LanguageRegistration } from "shiki"

const webvtt: LanguageRegistration[] = [
  {
    name: "webvtt",
    scopeName: "text.webvtt",
    repository: {},
    patterns: [
      { match: "^WEBVTT\\b.*$", name: "keyword.control.webvtt" },
      {
        begin: "^NOTE(?:[ \\t].*)?$",
        end: "^\\s*$",
        name: "comment.block.webvtt",
      },
      {
        begin: "^STYLE(?:[ \\t].*)?$",
        beginCaptures: { 0: { name: "keyword.control.webvtt" } },
        end: "^\\s*$",
        patterns: [
          { match: "::cue(?:-region)?", name: "entity.name.tag.css" },
          { match: "#[\\da-fA-F]{3,8}\\b", name: "constant.numeric.css" },
          {
            match: "\\b[\\w-]+(?=\\s*:)",
            name: "support.type.property-name.css",
          },
          { match: "\\b\\d+(?:\\.\\d+)?%?", name: "constant.numeric.css" },
        ],
      },
      {
        match: "^(?:REGION|X-TIMESTAMP-MAP)\\b",
        name: "keyword.control.webvtt",
      },
      {
        match: "\\b(?:\\d{2,}:)?\\d{2}:\\d{2}\\.\\d{3}\\b",
        name: "constant.numeric.webvtt",
      },
      { match: "-->", name: "keyword.operator.webvtt" },
      {
        match: "\\b(?:vertical|line|position|size|align|region):",
        name: "entity.other.attribute-name.webvtt",
      },
      { match: "<\\/?[\\w.]+(?:\\s+[^>]*)?>", name: "entity.name.tag.webvtt" },
      {
        match: "&(?:[a-zA-Z]+|#\\d+|#x[\\da-fA-F]+);",
        name: "constant.character.entity.webvtt",
      },
    ],
  },
]

export default webvtt
