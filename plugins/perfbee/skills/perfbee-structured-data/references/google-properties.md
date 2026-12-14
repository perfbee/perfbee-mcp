# Google's properties for each rich result

What Google's structured data documentation lists for each feature, as PerfBee's check reads it (checked on 2026-12-03). A missing required property is an error (`structured_data_errors`); a missing recommended one is a notice (`structured_data_warnings`). Google changes these pages: when a user's result disagrees with this table, trust the linked page and the Rich Results Test.

Valid markup makes a page eligible for a rich result. It never guarantees one.

## Features

### Product snippet and merchant listing

- Types: `Product`
- Required: `name`; one of `offers` / `review` / `aggregateRating`
- Recommended: `aggregateRating`, `offers`, `review`, `image`, `brand`, `description`
- Inside `offers`: `Offer`; one of `price` / `priceSpecification`; recommended `availability`, `priceCurrency`, `priceValidUntil`
- Inside `offers`: `AggregateOffer`; required `lowPrice`, `priceCurrency`; recommended `highPrice`, `offerCount`
- Inside `aggregateRating`: `AggregateRating`; required `ratingValue`; one of `ratingCount` / `reviewCount`; recommended `bestRating`, `worstRating`
- Inside `review`: `Review`; required `author`, `reviewRating`; recommended `datePublished`
- Inside `review > author`: `Person` or `Organization`; required `name`
- Inside `review > reviewRating`: `Rating`; required `ratingValue`; recommended `bestRating`, `worstRating`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/product-snippet

### Product variants

- Types: `ProductGroup`
- Required: `name`
- Recommended: `aggregateRating`, `brand`, `description`, `hasVariant`, `productGroupID`, `review`, `url`, `variesBy`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/product-variants

### Article

- Types: `Article` and its subtypes
- Required: none
- Recommended: `author`, `datePublished`, `dateModified`, `headline`, `image`
- Inside `author`: `Person` or `Organization`; recommended `name`, `url`
- Inside `speakable`: `SpeakableSpecification`; one of `cssSelector` / `xPath` / `xpath`
- Inside `hasPart`: `WebPageElement`; recommended `isAccessibleForFree`, `cssSelector`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/article

### Breadcrumb

- Types: `BreadcrumbList`
- Required: `itemListElement`
- Inside `itemListElement`: `ListItem`; required `position`; one of `name` / `item`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/breadcrumb

### Organization

- Types: `Organization` and its subtypes
- Required: none
- Recommended: `name`, `url`, `logo`, `sameAs`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/organization

### Local business

- Types: `LocalBusiness` and its subtypes
- Required: `name`, `address`
- Recommended: `geo`, `openingHoursSpecification`, `priceRange`, `telephone`, `url`
- Recommended on `FoodEstablishment`: `menu`, `servesCuisine`
- Inside `geo`: `GeoCoordinates`; recommended `latitude`, `longitude`
- Inside `aggregateRating`: `AggregateRating`; required `ratingValue`; one of `ratingCount` / `reviewCount`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/local-business

### Event

- Types: `Event` and its subtypes
- Required: `name`, `startDate`, `location`
- Recommended: `description`, `endDate`, `eventStatus`, `image`, `offers`, `organizer`, `performer`
- Inside `organizer`: `Organization` or `Person`; recommended `name`, `url`
- Inside `performer`: `Person` or `PerformingGroup`; recommended `name`
- Inside `location`: `Place`; required `address`; recommended `name`
- Inside `offers`: `Offer`; recommended `availability`, `price`, `priceCurrency`, `url`, `validFrom`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/event

### Recipe

- Types: `Recipe`
- Required: `image`, `name`
- Recommended: `aggregateRating`, `author`, `cookTime`, `datePublished`, `description`, `keywords`, `nutrition`, `prepTime`, `recipeCategory`, `recipeCuisine`, `recipeIngredient`, `recipeInstructions`, `recipeYield`, `totalTime`, `video`
- Inside `aggregateRating`: `AggregateRating`; required `ratingValue`; one of `ratingCount` / `reviewCount`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/recipe

### Video

- Types: `VideoObject`
- Required: `name`, `thumbnailUrl`, `uploadDate`
- Recommended: `contentUrl`, `description`, `duration`, `embedUrl`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/video

### Job posting

- Types: `JobPosting`
- Required: `datePosted`, `description`, `hiringOrganization`, `title`; one of `jobLocation` / `applicantLocationRequirements`
- Recommended: `baseSalary`, `directApply`, `employmentType`, `identifier`, `validThrough`
- Inside `hiringOrganization`: `Organization`; required `name`
- Inside `jobLocation`: `Place`; required `address`
- Inside `jobLocation > address`: `PostalAddress`; required `addressCountry`; recommended `addressLocality`, `addressRegion`, `postalCode`, `streetAddress`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/job-posting

### Review snippet

- Types: `Review`
- Required: `itemReviewed`, `reviewRating`, `author`
- Recommended: `datePublished`
- Inside `hasPart`: `WebPageElement`; recommended `isAccessibleForFree`, `cssSelector`
- Inside `author`: `Person` or `Organization`; required `name`
- Inside `reviewRating`: `Rating`; required `ratingValue`; recommended `bestRating`, `worstRating`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/review-snippet

### Person

- Types: `Person`
- Required: none
- Recommended: `name`, `url`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/article

### Website name

- Types: `WebSite`
- Required: `name`, `url`
- Recommended: `alternateName`
- Google's page: https://developers.google.com/search/docs/appearance/site-names

### Software app

- Types: `SoftwareApplication`, `MobileApplication`, `WebApplication`
- Required: `name`, `offers`; one of `aggregateRating` / `review`
- Recommended: `applicationCategory`, `operatingSystem`
- Inside `offers`: `Offer`; required `price`; recommended `priceCurrency`
- Inside `aggregateRating`: `AggregateRating`; required `ratingValue`; one of `ratingCount` / `reviewCount`
- Inside `review`: `Review`; required `author`, `reviewRating`; recommended `datePublished`
- Inside `review > author`: `Person` or `Organization`; required `name`
- Inside `review > reviewRating`: `Rating`; required `ratingValue`; recommended `bestRating`, `worstRating`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/software-app

### Dataset (Dataset Search only, not Google Search)

- Types: `Dataset`
- Required: none
- Recommended: `name`, `description`, `creator`, `distribution`, `identifier`, `keywords`, `license`, `spatialCoverage`, `temporalCoverage`, `url`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/dataset

### Q&A page

- Types: `QAPage`
- Required: `mainEntity`
- Inside `mainEntity`: `Question`; required `name`, `answerCount`; one of `acceptedAnswer` / `suggestedAnswer`; recommended `author`, `datePublished`, `text`
- Inside `mainEntity > comment`: `Comment`; required `text`; recommended `author`, `datePublished`
- Inside `mainEntity > acceptedAnswer`: `Answer`; required `text`; recommended `author`, `datePublished`, `upvoteCount`, `url`
- Inside `mainEntity > suggestedAnswer`: `Answer`; required `text`; recommended `author`, `datePublished`, `upvoteCount`, `url`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/qapage

### Carousel

- Types: `ItemList`
- Required: `itemListElement`
- Inside `itemListElement`: `ListItem`; required `position`; one of `url` / `item`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/carousel

### Course list

- Types: `Course`
- Required: `name`, `description`
- Recommended: `provider`
- Inside `hasPart`: `WebPageElement`; recommended `isAccessibleForFree`, `cssSelector`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/course

### Discussion forum

- Types: `DiscussionForumPosting`, `SocialMediaPosting`
- Required: `author`, `datePublished`; one of `text` / `image` / `video`
- Recommended: `comment`, `commentCount`, `dateModified`, `headline`, `interactionStatistic`, `url`
- Inside `author`: `Person` or `Organization`; required `name`; recommended `url`
- Inside `comment`: `Comment`; required `author`, `datePublished`; one of `text` / `image` / `video`; recommended `comment`, `commentCount`, `dateModified`, `interactionStatistic`, `url`
- Inside `comment > author`: `Person` or `Organization`; required `name`; recommended `url`
- Inside `interactionStatistic`: `InteractionCounter`; required `interactionType`, `userInteractionCount`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/discussion-forum

### Education Q&A

- Types: `Quiz`
- Required: `hasPart`
- Recommended: `about`, `educationalAlignment`
- Inside `hasPart`: `Question`; required `acceptedAnswer`, `eduQuestionType`, `text`
- Inside `hasPart > acceptedAnswer`: `Answer`; required `text`
- Inside `educationalAlignment`: `AlignmentObject`; recommended `alignmentType`, `targetName`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/education-qa

### Employer aggregate rating

- Types: `EmployerAggregateRating`
- Required: `itemReviewed`, `ratingValue`; one of `ratingCount` / `reviewCount`
- Recommended: `bestRating`, `worstRating`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/employer-rating

### Image metadata

- Types: `ImageObject`
- Required: none; one of `contentUrl` / `url`
- Recommended: `acquireLicensePage`, `copyrightNotice`, `creator`, `creditText`, `license`
- Judged only when the node carries: `acquireLicensePage`, `copyrightNotice`, `creator`, `creditText`, `license`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata

### Math solver

- Types: `MathSolver`
- Required: `potentialAction`, `url`, `usageInfo`
- Recommended: `assesses`, `inLanguage`
- Inside `potentialAction`: `SolveMathAction`; required `mathExpression-input`, `target`; recommended `eduQuestionType`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/math-solvers

### Movie

- Types: `Movie`
- Required: `name`, `image`
- Recommended: `aggregateRating`, `dateCreated`, `director`, `review`
- Inside `aggregateRating`: `AggregateRating`; required `ratingValue`; one of `ratingCount` / `reviewCount`; recommended `bestRating`, `worstRating`
- Inside `review`: `Review`; required `author`, `reviewRating`; recommended `datePublished`
- Inside `review > author`: `Person` or `Organization`; required `name`
- Inside `review > reviewRating`: `Rating`; required `ratingValue`; recommended `bestRating`, `worstRating`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/movie

### Profile page

- Types: `ProfilePage`
- Required: `mainEntity`
- Recommended: `dateCreated`, `dateModified`
- Inside `mainEntity`: `Person` or `Organization`; one of `name` / `alternateName`; recommended `alternateName`, `description`, `identifier`, `image`, `sameAs`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/profile-page

### Speakable

- Types: `SpeakableSpecification`
- Required: none; one of `cssSelector` / `xPath` / `xpath`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/speakable

### Subscription and paywalled content

- Types: `CreativeWork`, `WebPage`, `Blog`, `Comment`, `HowTo`, `Message`
- Required: `isAccessibleForFree`
- Judged only when the node carries: `isAccessibleForFree`
- Inside `hasPart`: `WebPageElement`; recommended `isAccessibleForFree`, `cssSelector`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/paywalled-content

### Vacation rental

- Types: `VacationRental`
- Required: `containsPlace`, `identifier`, `image`, `name`; one of `geo` / `latitude`; one of `geo` / `longitude`
- Recommended: `additionalType`, `address`, `aggregateRating`, `brand`, `checkinTime`, `checkoutTime`, `description`, `knowsLanguage`, `review`
- Inside `containsPlace`: `Accommodation`; required `occupancy`; recommended `additionalType`, `amenityFeature`, `bed`, `floorSize`, `numberOfBathroomsTotal`, `numberOfBedrooms`, `numberOfRooms`
- Inside `containsPlace > occupancy`: `QuantitativeValue`; required `value`
- Inside `geo`: `GeoCoordinates`; required `latitude`, `longitude`
- Inside `address`: `PostalAddress`; recommended `addressCountry`, `addressLocality`, `addressRegion`, `postalCode`, `streetAddress`
- Inside `aggregateRating`: `AggregateRating`; required `ratingValue`; one of `ratingCount` / `reviewCount`; recommended `bestRating`, `worstRating`
- Inside `review`: `Review`; required `author`, `datePublished`, `reviewRating`
- Inside `review > author`: `Person` or `Organization`; required `name`
- Inside `review > reviewRating`: `Rating`; required `ratingValue`; recommended `bestRating`, `worstRating`
- Google's page: https://developers.google.com/search/docs/appearance/structured-data/vacation-rental

## Features Google ended

Markup for these is still valid schema.org, but Google shows no rich result for it any more. Do not add it to win one; leave existing markup alone unless the user wants it gone.

- `FAQPage` (FAQ): ended 2026-05-07. FAQ results are no longer shown in Google Search; the markup is still valid schema.org and is not judged.
- `PracticeProblem` (Practice problem): ended 2026-01-06. Search Console and the Rich Results Test stopped supporting it in January 2026.
- `SpecialAnnouncement` (Special announcement): ended 2025-09-09. Not judged.
