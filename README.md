<p align="center">
  <img src="docs/images/feel-brand.png" alt="Emotions : FEEL : Expressed" width="100%">
</p>

# FEEL Studio

Create something that feels personal. Make interactive digital gifts, letters, storybooks and cinematic experiences for the people who matter.

**[Open FEEL Studio](https://ashritom.github.io/feel-studio/)** · **[Open FEEL Viewer](https://ashritom.github.io/feel-studio/feel-viewer/)**

## Create your way

| Mode | What you can create |
| --- | --- |
| Canvas | A freely arranged interactive page with text, media and widgets. |
| Storybook | Chapters, handwritten letters, memories and page transitions. |
| Cinema | Timed scenes, animations, audio and video. |
| Gifts | Living bouquets, surprise boxes and interactive keepsakes. |

Normal mode keeps the essentials simple; Studio mode offers detailed editing controls. The Studio guide remains available from the interface.

## Living bouquets

![Seven flower combinations assembled using the wrapped-bouquet geometry](docs/images/living-bouquets.webp)

Mix individual botanical cutouts, arrange bouquets, choose wrapping and ribbon colours, and hide a personalised note inside each flower. Choose from fan, round and cascade arrangements.

## Interactive keepsakes

![Examples of FEEL's original keepsake artwork](docs/images/keepsakes.webp)

Create memories with letters, scrolls, journals, candles, lockets, paper planes, musical keepsakes and more. Each interaction has its own reveal.

## Share a gift

1. Finish your creation and preview the desktop and mobile layouts.
2. Choose **Share** or **Download gift** to save the HTML gift to your device.
3. Send the HTML attachment and the opening message containing the Viewer link to your recipient. If a sharing app cannot send both together, attach the downloaded file and paste the provided opening message.
4. The recipient saves the file to Downloads or Files, opens **FEEL Viewer** in a browser and selects the saved HTML gift.

No Viewer app installation, ZIP extraction or personal account is required. The Viewer reads the gift locally in the browser; the standard file-opening workflow does not upload the gift to a server. External media links still depend on the network, provider permissions and embed availability. Password protection is optional; share the password separately.

HTML gift size is not limited by GitHub Pages' individual hosted-file limits because recipients send their own file, not a website deployment. The current parser allows up to 250 MiB of packaged media and 16 MiB of metadata; HTML encoding adds overhead. Actual workable sizes depend on the phone's memory and the sharing app's attachment limits. No automatic lossy reduction of embedded media is required by the export format.

## Responsive editing

FEEL supports desktop and phone layouts, including independent mobile arrangements for freely placed elements. Use both previews before sharing, particularly for custom compositions. Delete a slide directly from its thumbnail; the last slide is protected and Undo restores an accidental deletion.

## Release and testing

Studio and Viewer use the same renderer and synchronized asset fingerprints. Both ship together; updating the Studio includes updating the Viewer.

- Run `node scripts/stamp-release.cjs` after modifying shared runtime files.
- Run `node scripts/stamp-release.cjs --check` and `node --test tests/*.test.cjs` before publishing.
- Use the separate [Testing Studio](https://ashritom.github.io/feel-studio-testing/) and its [Testing Viewer](https://ashritom.github.io/feel-studio-testing/feel-viewer/) for release checks.
- Keep the original production repository's history and tag its stable revision before promoting a verified build.

See [v4.4.3 release checks](QA-v4.4.3.md) and [historical release notes](RELEASE-HISTORY.md). The historic notes include earlier sharing workflows that are not the current default.

Font and bundled library license notices are available in [assets](assets/).
