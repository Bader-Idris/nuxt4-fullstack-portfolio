<template>
  <div class="hobby-detail">
    <h1 class="title">{{ hobbyTitle }}</h1>
    <div class="content-placeholder">
      <Icon name="mdi:construction" size="64" class="icon" />
      <p>{{ t('about.professional.description', 'Please stay tuned, this page requires fixes,') }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const { t, locale } = useI18n();
const localePath = useLocalePath();
const config = useRuntimeConfig();

const hobbyId = computed(() => route.params.id as string);

const hobbyTitle = computed(() => {
  const id = hobbyId.value;
  return id.charAt(0).toUpperCase() + id.slice(1).replace(/-/g, ' ');
});

const seoTitle = computed(() => `${hobbyTitle.value} | Hobbies`);
const seoDescription = computed(() => `Learn more about my ${hobbyTitle.value} hobby.`);
const localizedPath = computed(() => localePath(`/about/hobbies/${hobbyId.value}`));
const canonicalUrl = computed(
  () => `${resolveSiteBaseUrl(config.public.siteUrl, config.public.originUrl)}${localizedPath.value}`,
);

useSeoMeta({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  ogTitle: () => seoTitle.value,
  ogDescription: () => seoDescription.value,
  ogType: "article",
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
.hobby-detail {
  @include flex-container(column, nowrap, center, center);
  width: 100%;
  height: 100%;
  color: $secondary4;
  text-align: center;
  gap: 20px;
  padding: 40px;
  overflow-y: auto;

  @include mobile {
    padding: 20px 15px;
  }

  .title {
    font-size: 2rem;
    background: linear-gradient(135deg, $secondary4 0%, $accent2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .content-placeholder {
    @include flex-container(column, nowrap, center, center);
    gap: 15px;
    opacity: 0.7;

    .icon {
      color: $accent1;
    }
  }
}
</style>
