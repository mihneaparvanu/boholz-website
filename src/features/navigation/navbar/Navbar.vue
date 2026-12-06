<script setup lang="ts">
import { computed } from "vue";
import type { ModelCategory } from "@/core/domain/categories/categories.types";
import type { Place } from "@/core/domain/locations/locations.types";

import NavbarDesktopTransparent from "./NavbarDesktopTransparent.vue";
import NavbarDesktopSolid from "./NavbarDesktopSolid.vue";
import NavbarMobile from "./NavbarMobile.vue";

import { useScrolledPast } from "@/features/navigation/navbar/useScrolledPast";
import { useIsHeroPage } from "@/features/navigation/navbar/useIsHeroPage";
import { usePathname } from "@/features/navigation/navbar/usePathname";

const props = defineProps<{
  categories: ModelCategory[];
  showhouses: Place[];
}>();

const isHero = useIsHeroPage();
const hasScrolled = useScrolledPast(64);
const pathname = usePathname();

// `variant` drives the desktop component swap (transparent over a hero,
// solid otherwise) and the desktop background. Mobile ignores this and
// is always rendered solid via the CSS override below — the cross-fade
// from transparent to solid as the user scrolled past the hero felt
// jarring on phones.
const variant = computed<"transparent" | "solid">(() =>
  isHero.value && !hasScrolled.value ? "transparent" : "solid",
);

const DesktopVariant = computed(() =>
  variant.value === "transparent"
    ? NavbarDesktopTransparent
    : NavbarDesktopSolid,
);
</script>

<template>
  <nav
    class="navbar wrapper"
    :data-variant="variant"
    aria-label="Hauptnavigation"
  >
    <div class="shell mobile">
      <NavbarMobile :current-path="pathname" />
    </div>

    <div class="shell desktop">
      <component
        :is="DesktopVariant"
        :categories="props.categories"
        :showhouses="props.showhouses"
        :current-path="pathname"
      />
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 10;
  view-transition-name: site-nav;
  height: var(--navbar-height);
}

/* Mobile is always solid — never transparent. The cross-fade between
   transparent and solid as the user scrolled past the hero felt jarring
   on phones. Default below, then desktop opts into the transparent state
   when over a hero. */
.navbar {
  background: var(--clr-surface-primary);
}

/* Desktop honours `data-variant`. The transparent state lives only at
   desktop+ — scope the rule inside the media query so its specificity
   doesn't leak below `--from-desktop`. */
@media (--from-desktop) {
  .navbar[data-variant="transparent"] {
    background: transparent;
  }
  .navbar[data-variant="solid"] {
    background: var(--clr-surface-primary);
  }
}

.shell {
  height: 100%;
}

.mobile {
  display: block;
}
.desktop {
  display: none;
}

@media (--from-desktop) {
  .mobile {
    display: none;
  }
  .desktop {
    display: block;
  }
}
</style>
