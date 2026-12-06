<script setup lang="ts">
import { computed } from "vue";
import { formatSquareMeters, formatCurrency } from "@/core/format";
import type { HouseModel } from "@/core/domain/house-models/houseModels.types.ts";
import Image from "@/core/design/primitives/Image.vue";
import ImagePlaceholder from "@/core/design/primitives/ImagePlaceholder.vue";
import RoofCapsule, { type RoofEntry } from "./RoofCapsule.vue";

const props = defineProps<{
  model: HouseModel;
  /** Suppress the bestseller star badge — set true when the card is rendered
   *  inside a bestseller listing (where every card would otherwise be starred). */
  hideStarBadge?: boolean;
}>();

const heroMediaItem = computed(() => props.model.media.find((m) => m.isHero));

const heroImage = computed(() => heroMediaItem.value?.path);

// One entry per card today; the array shape leaves room for future
// dual-roof variants (e.g. Stadtvilla available as Walmdach + Flachdach).
const roofEntries = computed<RoofEntry[]>(() => {
  const type = props.model.roofType;
  if (!type) return [];
  return [{ type, pitch: props.model.roofPitch }];
});
</script>

<template>
  <div class="card-wrapper">
    <div class="image-wrapper">
      <Image
        v-if="heroMediaItem"
        class="image"
        :path="heroMediaItem.path"
        :alt="heroMediaItem.alt ?? model.title"
        :width="heroMediaItem.width"
        :height="heroMediaItem.height"
      />
      <div v-else class="image">
        <ImagePlaceholder />
      </div>
      <span
        v-if="model.isFeatured && !hideStarBadge"
        class="featured-badge"
        aria-label="Bestseller"
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="currentColor"
          stroke="currentColor"
          stroke-width="2.25"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polygon
            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
          />
        </svg>
      </span>
    </div>
    <div class="content-wrapper">
      <div class="title-surface">
        <h3 class="title">{{ model.title }}</h3>
        <p>
          {{
            model.livingArea
              ? formatSquareMeters(model.livingArea)
              : "auf Anfrage"
          }}
        </p>
      </div>
      <div class="price-rooms">
        <p v-if="model.price">{{ formatCurrency(model.price) }}</p>
        <p v-else class="on-request">Preis auf Anfrage</p>
        <RoofCapsule v-if="roofEntries.length" :entries="roofEntries" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.card-wrapper {
  display: flex;
  flex-direction: column;
  height: 400px;
  border: 2px solid var(--clr-border-primary);
  border-radius: var(--radius-md);
  overflow: hidden;

  @media (--mobile) {
    height: auto;
  }
}

.image-wrapper {
  position: relative;
  width: 100%;
  height: 80%;
  flex-shrink: 0;

  @media (--mobile) {
    height: auto;
    aspect-ratio: 4 / 3;
  }
}

.image {
  width: 100%;
  height: 100%;
  object-fit: cover;

  @media (--mobile) {
    height: auto;
    aspect-ratio: 4 / 3;
  }
}

.featured-badge {
  position: absolute;
  top: var(--spacing-3);
  right: var(--spacing-3);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-full);
  background: var(--clr-accent-primary);
  color: var(--clr-pure-white);
  box-shadow: 0 2px 6px rgb(0 0 0 / 0.2);
  z-index: 1;
  pointer-events: none;
}

.content-wrapper {
  display: grid;
  grid-template-areas: "title-surface price-rooms";
  align-items: center;
  padding: var(--spacing-2) var(--spacing-3);
}

.title-surface {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--spacing-1);
  grid-area: title-surface;

  .title {
    font-weight: 400;
    font-size: var(--fs-body);
  }
}

.price-rooms {
  display: flex;
  flex-direction: column;
  align-items: end;
  gap: var(--spacing-1);
  grid-area: price-rooms;
}

.on-request {
  font-size: var(--fs-body-sm);
  color: var(--clr-content-secondary);
  white-space: nowrap;
}
</style>
