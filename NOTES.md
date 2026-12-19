# MatchMaker — Version 1
SDK: 58. Keep this SDK until the phone’s Expo Go changes.
AI model: gpt-5.6-luna

## Run
From this MatchMaker folder, run `node scripts/configure.mjs`, then `node helper/server.mjs`.
In a second terminal, run `cd phone` then `npx expo start --lan --port 8081`.
Keep the laptop awake and both processes running. No CI=1; live reload stays enabled.
Phone and laptop must share the same Wi-Fi. An Expo tunnel does not tunnel the helper; use LAN or separately configure an authenticated HTTPS helper.
Current Expo link: exp://192.168.0.212:8081
Current helper: http://192.168.0.212:8787
QR code: .runtime/MatchMaker-QR.png (local only).

## AI and privacy
The AI key comes only from server-side getKey() in helper/get-key.mjs. MindDo settings KEYGEN_URL and KEYGEN_TOKEN are read from ignored .env; never put them in the phone app. Keys are cached until expiry, with at most one renewal for an invalid key. The local pairing token is separate and ignored by Git.
helper/ask-ai.mjs reads this model and the AI instructions in BRIEF.md on every request. It sends only saved clothing names, types, colors and selected style when Make an outfit for me is pressed. No photos leave the device. Thinking… disables the button while waiting. MindDo messages are shown safely; other failures give connection guidance.
The app accepts only owned clothing IDs, never arbitrary AI answers. Outfit pictures and clothing names appear on a labeled 2D mannequin layout. This is not realistic try-on or a guarantee of taste, fit or safety. No open-ended chat in V1. Mannequin is the default to satisfy the safety plan; an optional device-only personal photo is now available (see December 2 update).
Wardrobe data and pictures save on the phone. Clearing app data or uninstalling can remove them; this is not a cloud backup.

## Done and checks
Existing SDK 58 blank-template project reused, not replaced. November 21: expo install --fix updated compatible SDK 58 patches; expo-doctor passed 20/20. Helper health and Expo status are healthy. Revised user brief saved on November 21. Native iOS and Android bundles exported; type checks, lint, and seven helper/API tests passed. Live web AI succeeded in earlier testing; current phone camera, persistence and end-to-end AI need a real-phone check. No generation is triggered just by opening the app.

## Next
Scan the QR code with Expo Go SDK 58, add a top and bottom, and press Make an outfit for me. Test closing/reopening the app. The competition dates and research statement in BRIEF.md are user-supplied and not independently verified.

## Maybe Later
- Completed December 2: choose a mannequin or an optional device-only personal photo.
- The user can note where each piece of clothing is stored.
- The user can tell the AI the weather or event to match the outfit.
- The user can mark an outfit as worn so the AI suggests forgotten clothes.
- The user can save outfits they like to a favorites list.
- The user can reject an outfit and get a new AI pairing.
- The user can delete their photos from the app at any time.
- The user can see which clothes they have not worn in a month.

## Existing web version
Web support remains available with `cd phone` then `npx expo start --web`. Vercel: repository root, Framework Other, Node 24.x, KEYGEN_URL and KEYGEN_TOKEN as server environment variables. vercel.json sets build/output; api/outfit.mjs shares server-only getKey(). Browser photos use local storage with optional crop controls. No Vercel deployment has been performed. The separate Thread website is a different project.

## Mobile visual refinement
MatchMaker now uses the Thread website’s sage palette, ivory mannequin asset, bordered outfit panel and two-column wardrobe cards. Style choices expand on demand. Search and category filters help browse saved clothes; tapping a card changes the preview. Clothing entry opens in a separate native modal. Existing storage and real AI connection are retained; SDK remains 58. Native photo background removal and the website’s canvas fabric shaping are not included in this visual update. Type checks, lint, iOS/Android/web export checked; physical-phone appearance still needs review.

## Blue mobile theme
Blue palette and prominent action buttons match the Thread website. Generate outfit stays in a bottom dock outside the scrolling content. Adjust fit opens a native screen with a stationary mannequin and scrollable position/size controls; changes persist with each clothing item. SDK 58 and AI request timing remain unchanged. Type checks, lint and native/web exports passed; physical-phone review remains pending.

## MVP outfit check — November 23, 2026
Status: works end to end in the local web app. Tested with an isolated test wardrobe: saved a top and bottom, refreshed, pressed Generate outfit, saw Thinking… with the button disabled, and received a real AI outfit containing only those saved items. The generated outfit also survived a refresh. Empty wardrobes show a helpful message. Test images were simple placeholders in a separate browser origin; the user’s wardrobe was not changed. No app rebuild was needed.
Checks: nine automated API/key/validation/crop tests passed; TypeScript and Expo lint passed. Physical Expo Go interaction was not tested in this check.
Try it: (1) Add at least one Top and one Bottom with photos, names and colors. (2) Press Generate outfit and wait for the saved clothing pictures and names to appear.

## Unified hosted site — November 23, 2026
Thread now uses the MatchMaker interface and real AI flow. `node scripts/sync-hosted-site.mjs` copies reviewed UI and AI source into ../sites/thread-wardrobe; build/publish that site through Sites. The existing hosted address stays the same. Runtime MindDo settings stay server-only. SDK remains 58.
Web storage now uses IndexedDB, importing older MatchMaker localStorage and Thread saved clothing/selection/placement without deleting originals. Native storage remains AsyncStorage. Wardrobes remain separate across origins/devices. Shared lint/type checks and 11 tests passed, as did native iOS/Android exports; hosted Worker was tested with real outfit generation.

## Pastel theme and photo cleanup — November 23, 2026
All platforms use soft mint surfaces, dark teal actions, readable dark text, selected-state labels and a distinct warning color. Wording focuses on matching owned clothes: Choose today’s outfit, Match my clothes, and Adjust preview. The mannequin appears only when an outfit is selected.
Photo cleanup now shares one local canvas editor on web and Expo Go (SDK 58 react-native-webview). It samples the full photo border for automatic removal, supports Erase/Restore brushes with soft edges, Undo, original restore, removal strength and four crop edges. Saved cutouts are transparent PNGs, including on native. No photos are uploaded. This is local plain-background cleanup plus manual correction, not remove.bg’s AI segmentation; complex backgrounds still need brushing.
After editing crop-editor.mjs or crop-pixels.mjs, run node scripts/build-crop-runtime.mjs, then node scripts/sync-hosted-site.mjs. The generated runtime avoids Function.toString on Hermes. Existing saved clothes and AI matching remain intact.
Verification: 15 automated tests passed; TypeScript and lint passed; web/iOS/Android exports passed. Browser checks covered erase/restore/undo/crop controls, photo persistence after refresh, and a real AI outfit request. Physical-phone editor gestures still need a device check.

## Simpler clothing controls — November 24, 2026
Project folder: /Users/sophiama/Documents/ChatGPT/SI Competition/matchmaker.
SDK remains 58. Clothing cards now have Edit and Delete; deletion asks for confirmation and removes the item from the current outfit too. Adding/editing uses automatic local background cleanup with one original-background toggle, bold category buttons, and always-visible Save/Cancel buttons. Manual cropping is available only in the mannequin adjustment screen.
Adjust outfit / crop opens a compact screen with a fixed mannequin and all selected pieces together. Each piece has sliders in this order: Left / right, Down / up, Size. Optional edge-crop sliders are below those controls. Changes save automatically. New/edited photos retain their aspect ratio for better starting placement; this preview does not predict real clothing fit. Busy AI requests disable editing to prevent conflicting changes.
Verification: 15 automated tests and TypeScript passed; web, iOS and Android exports passed. Browser checks confirmed editing and slider persistence after refresh, the delete confirmation/cancel flow, and a real AI outfit request. Actual deletion was code-reviewed; user clothing was not deleted during testing. Physical-phone gestures still need a device check. Background cleanup works best on plain backgrounds and is not AI garment segmentation.

## Mannequin choice — December 2, 2026
Added Preview on: Mannequin / My photo. Mannequin remains the default for new and existing wardrobes. My photo opens the system photo picker only when requested; cancelling leaves the preview unchanged. Users can switch back to the mannequin, change their photo, or remove the app’s saved personal photo. Removing it returns to mannequin and leaves the original photo library untouched.
The choice and optional photo persist in existing device-local wardrobe storage. Both outfit and adjustment previews use the selection. Photos are never included in AI requests; saved clothing, style, and matching behavior stay intact. This is a simple 2D overlay, not realistic virtual try-on. SDK stays 58 and no dependencies were added.
Fixed an existing slider lint issue by updating the callback ref after rendering and retaining the gesture responder in state; documented the lint false positive for deferred gesture callbacks.
Checks: all 15 existing API/privacy/crop/migration tests passed; TypeScript, Expo lint, and web/iOS/Android exports passed. Photo picker, refresh persistence, removal, and slider gestures still need a hands-on device check. Hosted Sites deployment was not changed; use the existing sync/publish workflow when ready to update that separate site.

## Clothing color dropper — December 2, 2026
Tap a clothing photo while adding or editing to pick its main color. The local canvas reads the original photo RGB at the tapped visible pixel, ignores transparent background, and fills the existing color field with a hex code plus a swatch. The color field remains editable for accessibility and patterned clothes. Lighting/shadows can affect the sampled shade; the UI explains where to tap. Existing saved color names remain compatible.
The web iframe and native WebView accept validated color messages separately from clothing cutouts, so sampling does not change the saved image. Only the selected color string goes through the existing AI request; photos remain on device. SDK 58 and dependencies are unchanged.
Checks: 16 tests passed, including RGB sampling, transparent/outside rejection, runtime generation, and existing privacy checks. TypeScript, lint, and web/iOS/Android exports passed. Physical-device tapping and a hands-on save/reopen check remain pending. Hosted site source/publishing remains separate; sync with scripts/sync-hosted-site.mjs when updating it.

## Guided clothing setup and short style quiz — December 2, 2026
Photo tips now ask for a flat, plain surface with a contrasting color and even light. The add/edit form starts with the color dropper; typing a color is an optional fallback. Replaced the original-background button with a live removal-strength slider (0 restores the original). Each adjustment starts from original pixels. New clothing retains an original photo locally and saves removal strength for later editing; older cutouts without originals cannot recover previously discarded pixels. Photos and originals remain excluded from AI requests.
Saving clothing selects that piece in its category and opens the adjustment view. The mannequin is larger and adapts to available height; arrows point to placement controls. Match my clothes scrolls to the outfit when the request starts and when it succeeds. The preview still does not predict real-life fit.
Added a visible optional three-question style quiz. It suggests one of four existing styles and applies it only with Use this style. Users can go back, close without changes, or select any existing style manually. Quiz answers are not sent to the AI; only the chosen style is saved.
Checks: 19 automated tests passed, including slider restoration, color sampling, quiz scoring/ties, every quiz result’s API compatibility, and existing privacy/validation tests. TypeScript and lint passed; web/iOS/Android exports passed. Isolated browser checks confirmed quiz completion/application, dropper selection, slider Off, automatic adjustment opening, and color/style/removal persistence after refresh. Physical Expo Go gestures still need a phone check.

## Clearer adjustment controls — December 5, 2026
Quiz Back and Close quiz now use lavender with dark purple text, distinct from mint answer options. Adjust outfit has a clearly named Crop clothing button; opening it puts edge-crop sliders before position/size controls. Live percentages appear beside each slider and in accessibility values: size relative to original size, crop relative to each image edge, position relative to the preview width/height. Existing placement values and saving behavior are preserved.

## Name then photo color — December 5, 2026
Add/edit clothing now starts with Type name, followed by a separate mint instruction bar: Tap clothing’s main color. Removed the typed-color fallback and its state; the photo dropper selects colors. Existing saved colors remain intact until a new color is picked. Photo tips, removal strength, category selection and saving are unchanged.

## Clothing shape adjustment — December 5, 2026
Crop clothing now includes Clothing width (50–150%, default 100%). It stretches only the clothing overlay horizontally, keeps its center and height, and works in both outfit previews. Values save with each piece; older items default to unchanged width. It does not reshape the mannequin or personal photo, predict fit, upload photos, or make AI requests.
Optional email/cloud backup was assessed but deferred under the user’s “if easy / low usage” condition: the current Vercel app has no user authentication, private photo storage, or per-account wardrobe database. Existing local saving remains. Adding sync requires a separate secure service setup and explicit photo-upload choices; no sign-in placeholder was added.

## Shape controls directly on adjustment screen — December 5, 2026
Removed the Crop clothing toggle. Crop, width, position and size controls are now directly available for every selected piece in the adjustment screen. Added Shape to mannequin for tops and bottoms: 0% keeps the original outline; increasing it progressively tapers the clothing toward the waist/hem (tops) or lower legs (bottoms). This is an approximate visual adjustment, not body measurement or real-fit prediction. It changes only clothing, preserves original photos, saves per piece, and makes no AI/network requests. Existing width adjustments remain supported.

## Color beside prompt, weather/event, tops and bottoms — December 9, 2026
Selected color and swatch now appear beside Tap clothing’s main color. Optional Weather and Event fields (80 characters each) persist locally and are sent only on Match my clothes through both API and LAN helper. AI instructions treat them as untrusted context and explicitly do not claim live weather knowledge. No automatic lookup, location permission or extra AI request was added.
Only tops and bottoms appear in entry, filters, wardrobe count and previews. Existing shoes/accessories remain stored but hidden; server validation filters old clients’ extra categories and accepts exactly one owned top plus one owned bottom. Photos remain excluded from AI requests.

## Easier context, signed adjustments and duplicate warnings — December 9, 2026
Weather and Occasion now sit above the preview. Temperature directions use a number followed by F/C (30F or 20C); common occasion chips are available. Shared client/server validation gives Weather not found or Occasion not found, and invalid context never triggers an AI request. Blank optional fields still work. Occasion matching uses a small explicit list and common aliases, not unrestricted text interpretation.
Adjustment controls use zero as unchanged with positive/negative ranges, except Size, which still starts at 100%. Width offsets preserve existing saved widths; negative crop adds transparent space and positive crop trims. Shape supports fuller negative and tapered positive values without changing the mannequin or original photo.
Adding/editing compares local photo thumbnails against saved originals/cutouts. Likely duplicates show a warning and the saved image; users may still save both. This approximate color/shape comparison can miss different angles or lighting and can flag similar clothes. It uses no AI request and uploads no photos. Failed or slow checks show a message instead of blocking saving indefinitely.
Checks: 26 tests, lint and TypeScript passed; web/iOS/Android exports passed. Isolated browser QA verified invalid context, correction, sampled color, duplicate warning/image, and negative adjustment persistence after refresh. User wardrobe was untouched. Physical-phone gestures and native duplicate scanning still need a device check.

## Open at outfit preview — December 9, 2026
On opening or refreshing the app, scroll directly to Preview on after saved wardrobe data and layout are ready. This happens once per app mount, so subsequent edits and ordinary scrolling do not pull the user back. Weather/occasion remain just above the preview. No photos or wardrobe data are changed and no AI request is made.
Checks: lint, TypeScript and web export passed. An isolated browser opening with a saved outfit placed the Preview on heading 23 pixels from the top of the viewport.

## Automatic garment alignment — December 12, 2026
The existing local background removal and tight crop now also measure the cutout's torso/waist band. Saving a top or bottom estimates its centered width and places it at the mannequin's shoulders or waist, with bounded height. Short bottoms remain shorter than long bottoms. Successful alignment resets manual placement/crop offsets to a new zero baseline; older saved clothes stay unchanged until edited and saved. Originals remain available and sliders still allow corrections. Ambiguous cleanup or background removal Off skips new alignment. This is approximate 2D placement, not body measurement or real fit prediction; flat front-facing clothing on a contrasting surface works best. No photos are uploaded and no additional AI calls are used.
Checks: 28 tests passed, including torso vs sleeve width, off-center margins, shorts vs pants and invalid metadata. Lint, TypeScript and web/iOS/Android exports passed. Isolated browser sample-shirt edit/save confirmed automatic centered placement and zeroed adjustment controls. Physical phone behavior and varied real garments still need hands-on checks.

## Explicitly optional occasion — December 12, 2026
Occasion now says optional in its placeholder and explains that leaving it blank matches for any day. No occasion clears a saved value and its validation error, making it easy to skip an unrecognized occasion. Existing client/server blank-occasion support remains. Lint, TypeScript, 11 relevant context/API tests and web export passed.

## Explicitly optional weather — December 12, 2026
Weather now says optional and has a No weather button that clears the saved temperature and its validation error. Users can skip weather and occasion independently or both together. Lint, TypeScript, 11 relevant context/API tests and web export passed.

## Mannequin-only preview — December 12, 2026
Removed Preview on choices, My photo controls and personal-photo explanatory text. Main and adjustment previews always render the mannequin, including for older wardrobes that selected a personal photo. Existing locally stored data is retained; no photos are uploaded or deleted. The preview starts directly with Your outfit, and adjustment guidance refers only to the mannequin. Lint, TypeScript, all 28 tests and web/iOS/Android exports passed. Browser control was unavailable in this session, so this change was not visually checked in the live preview.

## Distinct section colors — December 12, 2026
Weather/occasion uses pastel blue, outfit mint, style plus quiz lavender, and the entire closet area peach. Each section has a matching border and readable dark text; existing selected-state controls retain their clear contrast. Lint, TypeScript and web export passed. Browser check confirmed section grouping and style expansion with an isolated test wardrobe.

## Consecutive outfit variety — December 18, 2026
Matching sends up to ten recent outfit ID pairs (no photos), including the current pairing. Validated owned top/bottom pairs form a shortlist that excludes the immediately previous pairing and favors less-used pieces and combinations. AI chooses for color/style/context within that shortlist; if it returns an owned but excluded pair, the server uses the best-ranked alternative without an extra AI call. A wardrobe with no alternative gets a clear add-another-piece message. History saves locally after successful suggestions and remains bounded; failed requests do not change it. Both Vercel and LAN helper enforce the rule. The separate Sites worker was not updated.
Checks: 31 tests passed; API tests additionally verified a repeated AI answer is replaced and a single possible outfit makes no extra AI call. Lint, TypeScript and web/iOS/Android exports passed. Existing section-color deployment was confirmed successful.
