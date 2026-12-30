<template>
  <div class="hobbies-index">
    <!-- <h1>Basic Three.js Cube </h1> -->
    <ThreeCanvas />
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n();
const localePath = useLocalePath();
const config = useRuntimeConfig();

const seoTitle = computed(() => t("about.hobbies.title"));
const seoDescription = computed(() => t("about.hobbies.description"));
const localizedPath = computed(() => localePath("/about/hobbies"));
const canonicalUrl = computed(
  () => `${resolveSiteBaseUrl(config.public.siteUrl, config.public.originUrl)}${localizedPath.value}`,
);

useSeoMeta({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  ogTitle: () => seoTitle.value,
  ogDescription: () => seoDescription.value,
  ogType: "website",
  ogUrl: () => canonicalUrl.value,
  twitterCard: "summary_large_image",
  twitterTitle: () => seoTitle.value,
  twitterDescription: () => seoDescription.value,
});

if (import.meta.server) {
  defineOgImage("Default.takumi", {
    title: seoTitle.value,
    description: seoDescription.value,
    language: locale.value,
    path: localizedPath.value,
  });

  useSchemaOrg([
    defineWebPage({
      name: seoTitle.value,
      description: seoDescription.value,
    }),
  ]);
}
</script>

<style lang="scss" scoped>
.hobbies-index {
  @include flex-container(row, nowrap, center, center);
  width: 100%;
  height: 100%;
}
</style>
