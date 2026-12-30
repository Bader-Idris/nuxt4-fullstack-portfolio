# Project Wiki

This folder holds the source files for the GitHub Wiki of this repository.
The pages are available in three languages:

| Language | Home page | Pages |
| --- | --- | --- |
| English | `Home.md` | `Getting-Started.md`, `Configuration.md`, `Deployment.md`, `Desktop-and-Mobile.md`, `Troubleshooting.md` |
| Español | `Home-es.md` | `Getting-Started-es.md`, `Configuration-es.md`, `Deployment-es.md`, `Desktop-and-Mobile-es.md`, `Troubleshooting-es.md` |
| العربية | `Home-ar.md` | `Getting-Started-ar.md`, `Configuration-ar.md`, `Deployment-ar.md`, `Desktop-and-Mobile-ar.md`, `Troubleshooting-ar.md` |

`_Sidebar.md` and `_Footer.md` are the shared GitHub Wiki sidebar and footer.

## Publish the wiki

GitHub keeps wiki pages in a separate Git repository. Follow these steps once:

1. Open the repository on GitHub and enable the wiki in **Settings → Features → Wikis**.
2. Open the **Wiki** tab and create the first page. GitHub creates the wiki repository.
3. Clone the wiki repository next to the project:

   ```bash
   git clone https://github.com/Bader-Idris/nuxt4-fullstack-portfolio.wiki.git
   ```

4. Copy all `.md` files from this folder into the wiki repository:

   ```bash
   cp wiki/*.md nuxt4-fullstack-portfolio.wiki/
   cd nuxt4-fullstack-portfolio.wiki
   git add .
   git commit -m "Add wiki pages in English, Spanish and Arabic"
   git push
   ```

5. Open `https://github.com/Bader-Idris/nuxt4-fullstack-portfolio/wiki` to view the pages.

Do not copy this `README.md` file into the wiki. It is the guide for this folder only.

## Update the wiki later

Edit the files in this folder, then copy them to the wiki repository and commit again.
