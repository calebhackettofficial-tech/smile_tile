# Seedance 2.0 on fal.ai: 15-second video generation

Research date: 2026-12-02. Sources are fal.ai model pages, their `llms.txt` schema pages and fal docs. No paid API was called. Items marked UNCONFIRMED conflict between sources or were not found.

## 1. Endpoint ids

| Tier | Mode | Endpoint id | Notes |
|---|---|---|---|
| Standard | text-to-video | `bytedance/seedance-2.0/text-to-video` | Main model. Input enum for resolution differs by source (see section 2). |
| Fast | text-to-video | `bytedance/seedance-2.0/fast/text-to-video` | 480p or 720p only. |
| Mini (cheapest, closest to a draft tier) | text-to-video | `bytedance/seedance-2.0/mini/text-to-video` | 480p or 720p. Cheapest per second. |
| Standard | image-to-video | `bytedance/seedance-2.0/image-to-video` | Takes `image_url` (required) and `end_image_url` (optional). |
| Fast | image-to-video | `bytedance/seedance-2.0/fast/image-to-video` | Listed on the text-to-video page; not fetched directly. |
| Standard | reference-to-video | `bytedance/seedance-2.0/reference-to-video` | Multi-reference (images, video, audio). |
| Fast | reference-to-video | `bytedance/seedance-2.0/fast/reference-to-video` | Listed on the text-to-video page; not fetched directly. |
| US region | text-to-video | `bytedance/seedance-2.0/us/text-to-video` | Seen in search results; not fetched. UNCONFIRMED pricing and schema. |

Other ids seen in search results: `fal-ai/bytedance/seedance` and `fal-ai/seedance-2/fast/text-to-video` (older or alternate paths). The press release mentions six endpoints. Verify ids in the fal playground or OpenAPI schema before hard-coding. Mini and the US endpoint are not confirmed on the same page as the others.

No draft or lite variant is named on fal. The mini tier is the lowest-cost option.

## 2. Input schema

### text-to-video (standard), `bytedance/seedance-2.0/text-to-video`

| Field | Type | Required | Default | Values |
|---|---|---|---|---|
| `prompt` | string | yes | none | No length limit stated (UNCONFIRMED). Spoken dialogue in double quotes gives lip-synced audio. |
| `resolution` | enum | no | `"720p"` | `480p`, `720p`. The llms.txt also lists `1080p` and `4k`. The docs page lists only 480p and 720p. 1080p as an input is UNCONFIRMED. |
| `duration` | enum string | no | `"auto"` | `"auto"`, `"4"` to `"15"` (whole seconds). **15 is allowed in one call.** |
| `aspect_ratio` | enum | no | `"auto"` | `auto`, `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, `9:16` |
| `generate_audio` | boolean | no | `true` | Sound effects, ambient sound, lip-synced speech. |
| `bitrate_mode` | enum | no | `"standard"` | `standard`, `high` (llms.txt; not on the model page) |
| `codec` | enum | no | `"auto"` | `auto`, `H264`, `H265` (llms.txt) |
| `return_last_frame` | boolean | no | `false` | Adds a `last_frame` image to the output. |
| `end_user_id` | string | no | none | For B2B use. |
| `seed` | integer | no | none | UNCONFIRMED as an input. The model page lists it; the llms.txt schema does not. Seed is always returned in the output. |

Not listed on any fetched page: `camera_fixed`, first-frame or last-frame inputs beyond `end_image_url`, prompt length limit.

### Fast text-to-video, `bytedance/seedance-2.0/fast/text-to-video`

Same fields as standard, except `resolution` is `480p` or `720p` only. Duration is 4 to 15 (`auto` default). Audio on or off is a boolean.

### Mini text-to-video, `bytedance/seedance-2.0/mini/text-to-video`

Fields: `prompt`, `resolution` (480p default 720p, but see note), `duration` (`auto`, 4 to 15), `aspect_ratio`, `generate_audio`, `codec`, `return_last_frame`, `end_user_id`. Resolution enum on the llms.txt is `480p`, `720p`. Default is `720p` (UNCONFIRMED whether default is 480p in practice; use `"480p"` explicitly for the cheap draft).

### image-to-video, `bytedance/seedance-2.0/image-to-video`

- `image_url` (required): jpg, jpeg, png, webp, gif or avif.
- `end_image_url` (optional): end frame. This is the only first/last-frame control on this endpoint.
- Other fields as in text-to-video.

### reference-to-video, `bytedance/seedance-2.0/reference-to-video`

- `prompt` (required). Refer to inputs as `@Image1`, `@Video1`, `@Audio1` (the model page's text-to-video notes say `[Image1]`; the llms.txt says `@Image1`. Use `@` and verify).
- `image_urls`: list, max 9. JPEG, PNG, WebP, BMP, TIFF, GIF, HEIC, HEIF, max 30 MB each.
- `video_urls`: list, max 3. MP4 or MOV. Combined length 2 to 15 s, under 50 MB total.
- `audio_urls`: list, max 3. MP3 or WAV. Combined 15 s or less, max 15 MB each. At least one image or video is required.
- Total of images, videos and audio cannot exceed 12.
- `resolution` enum: `480p`, `720p`, `1080p`, `4k`.
- `duration`, `aspect_ratio`, `generate_audio`, `bitrate_mode`, `codec`, `return_last_frame`, `end_user_id` as above.
- No input seed. No first/last frame fields beyond `return_last_frame`.

## 3. Pricing

Per second of generated video, from the model pages.

| Endpoint and tier | Price | 15 s cost |
|---|---|---|
| Mini text-to-video, 480p | $0.0721 / s | **$1.08** (cheapest) |
| Mini text-to-video, 720p | $0.1547 / s | $2.32 |
| Fast text-to-video, 720p | $0.2419 / s | $3.63 |
| Standard text-to-video, 720p, with audio | $0.3034 / s | $4.55 |
| Standard text-to-video, 1080p | $0.682 / s | **$10.23** (highest resolution with a per-second price) |

- Standard 480p per-second price: not listed. The standard page says the cost is the same with or without audio.
- Token pricing (standard, text-to-video): $0.014 per 1,000 tokens at 480p, 720p and 1080p; $0.008 per 1,000 tokens at 4K. Tokens = (height × width × duration × 24) / 1024.
- Reference-to-video: $0.014 per 1,000 tokens without video references, $0.0086016 with video references (480p to 1080p). 4K: about $0.008 and $0.0048.
- Fast token rate: $0.0112 per 1,000 tokens (720p).
- Mini token rate: $0.007 per 1,000 tokens at 480p and 720p.

**2K final price for 15 s: UNCONFIRMED, not offered.** No 2K option exists in any fetched source. The closest final options are 1080p at $0.682/s, so about $10.23 for 15 s, or 4K billed by tokens (not computed here; UNCONFIRMED resolution pixel size for 4K).

Prices are fal's listed rates at the time of research. Check the model page before budgeting.

## 4. Draft mode and draft-to-final

- No draft or preview option is named on fal.
- **Cheapest draft: mini text-to-video at 480p, $0.0721/s, about $1.08 for 15 s.** Use it to check prompt and timing.
- Upgrade path: rerun on `bytedance/seedance-2.0/text-to-video` (or fast) at 720p or 1080p with the same prompt.
- Same seed: UNCONFIRMED. Seed appears as an output on every endpoint. Seed as an input is listed on one page and missing on the llms.txt schemas. Even with a seed, the docs say results "may still vary slightly." If seed is not accepted, keep the prompt identical and accept variation.
- Mini and standard are different models. A draft from mini will not match the final frame for frame. Treat the draft as a check on the prompt, not a preview of the final.

## 5. Queue API

Use the fal client `subscribe` helper, or the queue REST flow.

```python
import fal_client
result = fal_client.subscribe(
    "bytedance/seedance-2.0/text-to-video",
    arguments={"prompt": "...", "duration": "15", "resolution": "720p", "aspect_ratio": "16:9", "generate_audio": True},
    with_logs=True,
)
video_url = result["video"]["url"]
```

- Submit: `fal.queue.submit(...)` in JS returns `request_id`, `status_url`, `response_url`, `cancel_url`. Use the returned URLs; do not build them.
- Status: poll until `status == "COMPLETED"`. A failed or cancelled request also reports COMPLETED, so check the result. A status stream exists at `/status/stream`. A webhook can be set on submit.
- Result: `fal.queue.result()` in JS; `get()` polls in Python.
- Queue host: `https://queue.fal.run`. One source lists a backup host (queue.falrun.com), UNCONFIRMED.
- Sync call: `POST https://fal.run/<endpoint-id>` with `Authorization: Key <FAL_KEY>` (the key is read from the environment; never print it).

Sources: https://fal.ai/docs/model-endpoints/queue , https://fal.ai/docs/api-reference/inference-api/queue/submit.md , https://fal.ai/docs/api-reference/client-libraries/javascript/queue.md

## 6. Output

```json
{
  "video": {
    "url": "https://v3b.fal.media/files/...",
    "content_type": "video/mp4",
    "file_name": "video.mp4",
    "file_size": 4352150
  },
  "seed": 1094575694
}
```

- MP4 URL at `result.video.url`. Optional `last_frame` when `return_last_frame` is true.
- Download the MP4 promptly; fal file URLs are temporary (UNCONFIRMED retention period).

## 7. Limits and prompt guidance

- Max duration per call: 15 s. Min 4 s. `auto` lets the model choose.
- Prompt length: UNCONFIRMED (no limit stated).
- Multi-shot: the docs mention multi-shot editing and show a "Cut scene to..." example. No timecode syntax or shot-list parameter is documented. For timed shots, write them as sequential sentences in the prompt, with per-shot durations (UNCONFIRMED that the model honours them).
- Dialogue: put spoken lines in double quotes for lip-synced audio.
- `camera_fixed`: not present on any fetched endpoint.
- Reference-to-video total media cap: 12 files combined.

## Recommended workflow

1. Draft: `bytedance/seedance-2.0/mini/text-to-video`, `resolution: "480p"`, `duration: "15"`, same aspect ratio as final. About $1.08.
2. Review prompt, shot timing and audio.
3. Final: `bytedance/seedance-2.0/text-to-video` (or `/fast/`) at `resolution: "720p"`, `duration: "15"`, `generate_audio: true`. About $4.55 standard or $3.63 fast. 1080p (about $10.23) only if UNCONFIRMED 1080p input is accepted. Test that with a single call only after owner approval.
4. Store the returned seed, but do not rely on it to reproduce the draft.

## Source URLs

- https://fal.ai/models/bytedance/seedance-2.0/text-to-video
- https://fal.ai/models/bytedance/seedance-2.0/text-to-video/llms.txt
- https://fal.ai/models/bytedance/seedance-2.0/fast/text-to-video/llms.txt
- https://fal.ai/models/bytedance/seedance-2.0/mini/text-to-video/llms.txt
- https://fal.ai/models/bytedance/seedance-2.0/reference-to-video/llms.txt
- https://fal.ai/docs/model-api-reference/video-generation-api/bytedance-seedance-2.0-text-to-video.md
- https://fal.ai/docs/model-api-reference/video-generation-api/bytedance-seedance-2.0-fast.md
- https://fal.ai/models/fal-ai/bytedance/seedance
- https://fal.ai/models/bytedance/seedance-2.0/us/text-to-video/llms.txt (search result only)
- https://www.barchart.com/story/news/1330804/fal-launches-seedance-20-api-marking-a-major-leap-in-ai-infrastructure (press release, endpoint count only)
- https://fal.ai/docs/model-endpoints/queue
