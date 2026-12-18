# Deploy

The site is hosted on GitHub Pages and published by the `deploy.yml` workflow:

- on every change to `main`;
- every day at 06:17 in Belém, so texts that depend on dates, such as tickets and the call for talks, stay current;
- when someone clicks **Run workflow**, in the **Actions** tab.

The deploy goes through the same checks as a pull request. If one fails, the published version stays online.

## The daily rebuild stopped

1. Open the **Actions** tab and look at the latest **Deploy** run.
2. No recent runs? GitHub turns off scheduled workflows in public repositories without activity for 60 days. Click **Enable workflow**.

## Undo a change

Click **Revert** on the pull request in GitHub and merge the new one. The deploy takes a few minutes.

## Search engines

Every deploy tells Bing and the other engines of [IndexNow](https://www.indexnow.org) which pages to visit. Google needs a step by hand, once.

Add the site to [Search Console](https://search.google.com/search-console) as a URL prefix and paste the token of the "HTML tag" option into `googleSiteVerification`, in `src/data/site.yaml`. After the deploy, submit `/sitemap-index.xml` under **Sitemaps**.
