# Baker’s Choice Essential

![Baker’s Choice Essential homepage](Homepage-preview.jpg)

The storefront is a progressive web app with no build step. Serve this directory over HTTPS or on localhost to enable installation and offline browsing. Opening `index.html` directly only previews the regular website.

## Install and use offline

1. Visit [Baker’s Choice Essential](https://bakerchoice.netlify.app/) while online. Let the catalogue load.
2. Choose **Install app** from the mobile menu or About Us section. On iPhone or iPad, open the site in Safari and choose **Share → Add to Home Screen**.
3. Launch the app from your home screen. Browse cakes and supplies, customise a cake or prepare a quote offline. Reconnect before opening a chat.

The order bag is session-only by default. **Keep my bag on this device** saves the items and personalisation details in this browser’s local storage. Turn it off to remove the saved copy. Avoid enabling it on shared devices. Unsubmitted form edits are not saved.

## Publish updates

Keep `index.html`, `manifest.webmanifest`, `sw.js`, `pwa.js`, `shop.js`, `designer.js`, `styles.css`, `_headers` and `assets/` together in the Netlify publish directory. Add any new catalogue assets to the list in `sw.js` and increment its cache version on every release. When a new version is ready, customers can choose **Update now** or close all open copies of the app and reopen it.

## Before launch

- Confirm the business spelling and social usernames. The WhatsApp number is +234 913 468 5940. Instagram, Telegram and TikTok use @bakerschoiceessential. Update `phone`, `handle` or individual network links near the top of `shop.js`. The footer phone link and the JavaScript fallback are in `index.html`.
- Confirm the example designs, product availability and flavours in `shop.js`. All photographs are AI-generated examples. If replacing a cake photo, adjust the matching icing outline and message position in `designer.js` to fit the new image.
- Customers select an item, edit it and request a quote. WhatsApp and Telegram links include a draft. Instagram users can copy the text into the chat. TikTok opens the profile. Check the destination accounts on a phone before sharing the site.
- The site has no order database or payment processing. Opening a chat can share draft details with the selected messaging service. Customers send the message themselves.
- Icing colours, decorations and inscriptions are approximate visual previews. Details such as age, gender, characters, date and extra design requests are passed along as text.

## Files

- `styles.css` contains the layout, typography and colours.
- `shop.js` handles the catalogue, search, order bag and enquiry links.
- `designer.js` handles the cake editor.
- `assets/logo.svg` is the custom bakery mark. `assets/fonts/` includes the local fonts and their licences.

## Image prompts

Created with the built-in image generation tool. The two catalogue sheets were exported as individual JPEGs.

### Main photo in assets/cherry.jpg

Use case: ads-marketing. Create an ultra-wide landscape photographic bakery hero banner, aspect ratio 2.5:1. No text or graphics anywhere. A real luxury patisserie editorial studio still life, photorealistic. Seamless pale warm powder blush pink background and matching matte tabletop, softly graduated together, no horizon line. The entire left 50% must be completely empty clean very light blush negative space for a headline to be added later. Place ONE magnificent full round tall vintage celebration cake centered at 73% of image width, filling most of the height. An exquisite ivory vanilla buttercream Lambeth cake with beautifully detailed thick piped shell borders, delicate scalloped piped garlands, tiny pearl dots. Several small narrow deep-red burgundy satin bows with long loose ends decorate the sides. A generous crown of glossy real deep red maraschino cherries with long curved stems, each sitting on a luxurious piped cream swirl around the top rim. View just slightly from above so top is visible. The cake sits on a classic glossy ivory ceramic pedestal cake stand with stem, base can be cropped by the bottom edge, leave a little space above the cherry stems. Scatter a few individual cherries with stems on the pink surface just beside the stand, with a loose trailing wavy burgundy satin ribbon at lower right. Soft dreamy angled afternoon sunlight from the upper left with subtle dappled soft shadows in the upper right, glowing highlights on cherries, detailed realistic buttercream texture, tactile and romantic. Premium bakery advertising campaign shot on a medium format camera. No people, no lettering, no other objects, no borders.

### Cake photos in assets/birthday.jpg, wedding.jpg, anniversary.jpg, baby.jpg, chocolate.jpg and butterfly.jpg

Use case: photorealistic-natural. One landscape 3:2 photographic contact sheet, edge-to-edge precise grid of 3 columns and 2 rows of SIX separate SQUARE premium cake photographs. NO gutters or lines or whitespace between tiles. Each square is its own professional closeup studio product shot of a single different beautiful cake fully visible and CENTERED, fills its square, shot a little above table level, on a simple stand, soft natural warm side light, tactile delicious realistic frosting. Cohesive editorial luxury bakery look, each with a different softly colored backdrop. Top left: pink piped vintage birthday cake with 5 slender tall lit striped birthday candles and tiny red cherries, blush pink background. Top center: elegant tall three tier white wedding cake with cascading cream and soft peach roses, soft beige linen curtains behind. Top right: stunning romantic heart-shaped deep cherry red piped buttercream cake with contrasting tiny white pearl dots, viewed from higher up to see the heart shape, on a soft pink backdrop. Bottom left: whimsical pale sky blue baby shower cake topped with a cute little tan teddy bear figurine with ivory and blue balloon toppers, soft pale blue backdrop. Bottom center: rich dark chocolate cake with a beautiful glossy chocolate drip, chocolate shards, mixed berries, cocoa brown backdrop. Bottom right: lovely pale lavender and white birthday cake decorated with intricate lilac buttercream flowers and delicate pastel butterflies, lilac background. No writing, no letters, no typography, no people, no numbers, no collages within the squares. Precise grid.

### Supply photos in assets/callets.jpg, sprinkles.jpg, vanilla.jpg, mixer.jpg, tins.jpg and piping.jpg

Use case: product-mockup. One landscape aspect ratio 3:2 photographic contact sheet. 3 columns, 2 rows of SIX individual SQUARE photographs. Precise grid with no gutters or margins between tiles. Each square is a different artisanal bakery shop product still life, soft warm daylight, styled beautifully with natural shadows against simple seamless pastel backdrops and matching surfaces. Very refined upscale food photography, closely framed, item centered. Top left: a lovely little ivory ceramic bowl piled with dark baking chocolate callets, a few scattered on a cafe latte background. Top center: a variety of pastel pink, white and gold sprinkles in a clear glass jar with the lid off on blush pink background. Top right: small clear glass bottle of amber pure vanilla extract with black cap, vanilla pods and creamy vanilla orchid flowers on a pale creamy beige backdrop. Bottom left: a beautiful blush pink electric stand mixer with stainless steel bowl against a pale pink backdrop. Bottom center: three different sizes of round silver aluminum cake baking tins nested and stacked on a warm light beige backdrop. Bottom right: white pastry piping bag fitted with a steel star tip and a collection of assorted shiny stainless steel frosting decorating nozzle tips arranged on a soft peach background. No labels, no lettering, no logos, no people, no text of any kind.
