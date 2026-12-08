# Zayaan — Personal Website

A responsive, sky-blue personal website for Zayaan. Built with plain HTML, CSS, and JavaScript, so it can be deployed to Vercel as a static site without a build step.

## Deploy to Vercel

### Option 1: Vercel Dashboard
1. Extract this ZIP file.
2. Put the project folder in a GitHub repository.
3. In Vercel, choose **Add New → Project** and import that repository.
4. Keep **Framework Preset** as **Other**.
5. Leave the **Build Command** empty and set **Output Directory** to `.`.
6. Select **Deploy**.

### Option 2: Vercel CLI
1. Extract the ZIP and open a terminal in the project folder.
2. Install the Vercel CLI if you do not already have it: `npm i -g vercel`.
3. Run `vercel` and follow the prompts.
4. For a production deployment, run `vercel --prod`.

## Add your TikTok profile link

Open `script.js` and update this line:

```js
tiktokUrl: ""
```

Add your own profile URL, for example:

```js
tiktokUrl: "https://www.tiktok.com/@yourusername"
```

The profile button will automatically use your link when it is a valid TikTok URL. Until then, the website clearly says that the personal profile link has not been added.

## Personal details included

- Name: Zayaan
- City: Karachi, Pakistan
- Brother: Dawood
- Father: Mansoor
- Hobbies: Singing, cooking, magic tricks, and making stories
- Favourite foods: Khichdi, daal chawal, karhi chawal, Maggi, and aloo rice
- Favourite cartoons: Doraemon and Shinchan
- Favourite sports: Football, cricket, and tennis
- Current video platform: TikTok only

No personal phone number, home address, or private social handle is included.
