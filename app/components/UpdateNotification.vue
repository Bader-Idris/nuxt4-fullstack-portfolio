<template>
  <Transition name="update-notice">
    <div
      v-if="update"
      class="update-notification"
      role="status"
      aria-live="polite"
    >
      <span class="update-notification__text">
        {{ t("messages.updateAvailable") }}
        {{ t("messages.update.newVersion", { version: update.version }) }}
      </span>
      <button
        class="update-notification__button"
        type="button"
        @click="openRelease"
      >
        {{ t("messages.update.viewRelease") }}
      </button>
      <button
        class="update-notification__dismiss"
        type="button"
        :aria-label="t('messages.update.dismiss')"
        @click="dismiss"
      >
        <Icon name="mdi:close" />
      </button>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const { t } = useI18n();
const { update, dismiss, openRelease } = useAppUpdate();
</script>

<style scoped lang="scss">
.update-notification {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 9999;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: min(440px, calc(100% - 40px));
  padding: 12px 14px 12px 20px;
  background-color: $primary2;
  color: $secondary1;
  border: 1px solid $accent1;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);

  &__text {
    font-size: 0.9rem;
    font-weight: 500;
    line-height: 1.35;
  }

  &__button {
    flex-shrink: 0;
    padding: 6px 14px;
    font-size: 0.85rem;
    font-weight: bold;
    color: $primary1;
    background-color: $accent1;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
      background-color: color-mix(in srgb, $accent1, white 10%);
    }
  }

  &__dismiss {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    padding: 4px;
    font-size: 1.1rem;
    color: $secondary1;
    background: transparent;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    opacity: 0.75;

    &:hover {
      opacity: 1;
    }
  }

  @include mobile {
    right: 12px;
    bottom: 12px;
    left: 12px;
    max-width: none;
    padding: 10px 12px 10px 16px;
  }
}

.update-notice-enter-active,
.update-notice-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}

.update-notice-enter-from,
.update-notice-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
</style>
