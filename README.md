NOTE: This is a fork of https://github.com/AllaliAdil/Manga-Downloader-Extension, which does not appear to be maintained any longer.

Major changes in this fork include:
- Updated to work with modern browser versions
- Fixed some broken or moved websites, added a few new ones
- Options UI for run-time host permissions, primarily useful to resolve some image download failures

See [the release notes](https://github.com/sparky8512/Manga-Downloader-Plus/releases) for more detail on the changes in each release.

---

# Considerations for running this extension

The changes on this fork have not been published to either of the Firefox or Chrome web stores, so using it requires some manual loading.

### Installing on Firefox

To install the latest release on Firefox browser, click [this link](https://github.com/sparky8512/Manga-Downloader-Plus/releases/latest/download/Manga-Downloader-Firefox.xpi) to install the signed .xpi file. That will install it as a normal extension, just one that gets updates from here instead of the Mozilla add-ons store. If you don't want it to update automatically, you can disable that via the Manage Extension menu item.

You can also load either the .zip file from the release assets or directly from a clone of this repository using extension development mode. You can find detailed instructions for that [here](https://extensionworkshop.com/documentation/develop/temporary-installation-in-firefox/), but you should only do this if you know what you're doing.

### Installing on Chrome or Edge

To install on Chrome or Edge browser (or other Chromium-based browser), first either download the Chrome .zip file from the release assets (latest one is [here](https://github.com/sparky8512/Manga-Downloader-Plus/releases/latest/download/Manga-Downloader-Chrome.zip)), or clone this repository. If using a release .zip file, extract it to an empty directory. Then from the extensions menu, select Manage Extensions, flip on the "Developer mode" toggle, and then click on "Load unpacked". Finally, select either the directory you extracted the .zip file to or the `src` directory of the cloned repository.

### Using browser profiles

Given the fairly wide set of websites this extension needs permission to access in order to do its job, it's a good idea to enable it only in a separate profile from the (probably default) one you use for every day browsing.

Information on how to use profiles on Chrome or Edge can be found on [this Chrome Help page](https://support.google.com/chrome/answer/2364824).

For Firefox, most current versions as of 2026-Mar have enabled a new profile manager. See [this Firefox Support page](https://support.mozilla.org/en-US/kb/profile-management) for usage details. The current ESR release version of Firefox does not have it enabled by default, but you can enable it by setting `browser.profiles.enabled` to `true` in the `about:config` page. Alternatively, you can still use the old profile manager as described in [this reddit post](https://www.reddit.com/r/firefox/comments/xtv2do/how_to_create_multiple_firefox_profiles_and/) and [this Firefox Support page](https://support.mozilla.org/en-US/kb/profile-manager-create-remove-switch-firefox-profiles).

### Host permissions

Speaking of permissions, this extension tries pretty hard to only request permissions it needs to do its job, while at the same time it tries to keep the permissions list up to date with changes on the supported websites. As a result of this, new versions of the extension often add or remove host permissions, but these don't always get enabled when updating from a prior release. This can result in a failure to download images. This extension should detect this case and direct the user to its options page, which will offer to request the missing permissions.

If you don't want to deal with this, you can toggle on access to all websites in the browser's extension management menu or you can go to this extension's options page (by clicking on its icon in the extension menu) and request host permission for `*`. This is not really recommended, though, because it will allow this extension to access and modify any web page you open.

---

# Supported Websites

As of 2026-Sep, the following websites have been confirmed to work:

- `toonily.com`
- `manhuaplus.com`
- `manhuaus.com`
- `mangakakalot.gg` (was `mangakakalot.com`)
- `manganato.gg`
- `readopm.com` (One Punch Man)
- `readberserk.com`
- `webtoons.com`
- `mangatown.com`
- `readhaikyuu.com` (redirects to `mangabolt.com`)
- `readsnk.com` (Shingeki no Kyojin)
- `readonepiece.com`
- `readmha.com` (My Hero Academia; redirects to `mangabolt.com`)
- `readjujutsukaisen.com`
- `readchainsawman.com`
- `demonslayermanga.com` (redirects to `mangabolt.com`)
- `readnaruto.com` (redirects to `mangabolt.com`)
- `tokyoghoulre.com`
- `readfairytail.com`
- `readkingdom.com`
- `readsololeveling.org`
- `read7deadlysins.com`
- `readkagurabachimanga.com`
- `readichithewitch.com`
- `bluelockread.com`
- `readjojos.com` (redirects to `mangabolt.com`)
- `readsakadays.com`
- `fanfox.net` (Manga Fox)
- `mangabolt.com` (some of the older `readX.com` sites now redirect here)
- `weebcentral.com`
- `mangaball.net`
- `mangak.io` (was `mangabuddy.com`)
- `mangago.me`
- `mangafire.to`

The following were previously supported but are currently broken:
- `kiryuu.org` (also `kiryuu.id`; new site format has its own download button, so unlikely to fix)
- `klz9.com` (formerly `kissaway.net` and `klmanga.com`; format has changed)
- `mangakiss.org` (status unknown, site was down at time of testing)

The following previously supported websites appear to be permanently offline:

- `mangareader.net` (there's a `mangareader.to`, but that appears to be a different site)
- `mangapanda.com` (there's a `mangapanda.io`, but that appears to be a different site)
- `mangazone.cc`
- `mangafort.com`
- `1stkissmanga.com` / `1stkissmanga.io`
- `zinmanga.com`
- `365manga.com`
- `toonily.net` (`toonily.com` is supported, but that appears to be a different site)
- `aloalivn.com`
- `manhuasworld.com`
- `mangafox.online` (there's a `fanfox.net` that brands itself as Manga Fox, but that appears to be a different site)
- `kissmanga.com`
- `readnoblesse.com`
- `readtowerofgod.com`
- `rawdevart.com` (there's a `rawdevart.art`, but that appears to be a different site)
- `mangatail.me` (used to redirect to `mangasaki.com`)
- `readmanhwa.com`
- `loveheaven.net`
- `qiman6.com`
- `qingman5.com`
- `full-metal-alchemist.com`
- `funmanga.com`
- `mngdoom.com`
- `mangainn.net`
- `mangafast.net`
- `lovehug.net`
- `mangakomi.io` (and `mangakomi.com`)
- `mangatx.to` (and `mangatx.com`; there's a `mangatx.cc`, but it uses a different format)
- `manganelo.com`
- `manganato.com` (`manganato.gg` looks similar, but appears to be a different site)
- `mangasee123.com` (closed in favor of new site `weebcentral.com`)
- `manga4life.com` (closed in favor of new site `weebcentral.com`)
- `readundead.com` (Undead Unluck)
- `sailmg.com` (MangaSail, `mangasaki.com` redirected here at one point, too)
- `toonclash.com` (Manga Clash)
- `readblackclover.com` (domain expired, try `mangabolt.com` instead)
