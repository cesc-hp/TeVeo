<template>
  <div class="sidebar-page">
    <section v-if="!isMobileOrTablet" class="sidebar-layout">
      <b-sidebar
        class="mini"
        :class="reduce ? 'reduce' : ''"
        position="fixed"
        :mobile="mobile"
        :reduce="reduce"
        type="is-light"
        open
        :can-cancel="false"
      >
        <div class="p-1">
          <b-menu class="is-custom-mobile">
            <b-menu-list v-for="(item, index) in menu" :key="index">
              <section class="b-tooltips">
                <b-tooltip
                  :square="false"
                  :active="reduce"
                  :label="item.label"
                  position="is-right"
                >
                  <b-menu-item
                    class="icon-sidebar"
                    :icon="item.icon"
                    :label="item.label"
                    size="is-medium"
                    @click="goTo(item.to)"
                  >
                  </b-menu-item>
                </b-tooltip>
              </section>
            </b-menu-list>
          </b-menu>
        </div>
      </b-sidebar>
    </section>
    <section v-else>
      <b-sidebar
        v-model="open"
        class="mobile"
        type="is-light"
        :fullheight="fullheight"
        :fullwidth="fullwidth"
        :overlay="overlay"
        :right="right"
        :can-cancel="false"
      >
        <div class="p-1">
          <b-menu class="is-custom-mobile">
            <b-menu-list v-for="(item, index) in menu" :key="index">
              <b-menu-item
                class="icon-sidebar"
                :icon="item.icon"
                :label="item.label"
                size="is-medium"
                @click="goTo(item.to)"
              >
              </b-menu-item>
            </b-menu-list>
          </b-menu>
        </div>
      </b-sidebar>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Sidebar',
  props: {
    reduce: {
      type: Boolean,
      // eslint-disable-next-line vue/require-valid-default-prop
      default: false
    }
  },
  data() {
    return {
      hover: true,
      expandWithDelay: false,
      mobile: 'reduce',
      menu: [
        {
          icon: 'home',
          to: '/home',
          label: this.$t('home'),
          items: null
        },
        {
          icon: 'movie',
          to: '/contentChannel/view-all',
          label: this.$t('channel'),
          items: null
        },
        {
          icon: 'new-box',
          to: '/recent',
          label: this.$t('recent'),
          items: null
        },
        {
          icon: 'playlist-check',
          to: '/recomendation',
          label: this.$t('recommended'),
          items: null
        },
        {
          icon: 'video',
          to: '/tvView',
          label: this.$t('tvLabel'),
          items: null
        },
        {
          icon: 'radio-tower',
          to: '/radioView',
          label: this.$t('radioLabel'),
          items: null
        }
      ],
      // prueba
      open: false,
      overlay: false,
      fullheight: true,
      fullwidth: false,
      right: false
    }
  },
  computed: {
    // reduce() {
    //   if (!this.reduce) {
    //     return true
    //   } else {
    //     return false
    //   }
    // },
    isMobileOrTablet() {
      if (this.$mq === 'mobile' || this.$mq === 'tablet') {
        return true
      } else {
        return false
      }
    }
  },
  watch: {
    reduce(val) {
      if (val) {
        this.open = false
      } else {
        this.open = true
      }
    }
  },
  methods: {
    goTo(to) {
      this.open = false
      this.$emit('close-menu')
      this.$router.push(to)
    }
  }
}
</script>

<i18n>
{
  "en": {
    "home": "Home",
    "recent": "Recent",
    "channel": "Channel",
    "recommended": "Recommended",
    "tvLabel": "TV-Live",
    "radioLabel": "Radio-Live"
  },
  "es": {
    "home": "Principal",
    "recent": "Reciente",
    "channel": "Canales",
    "recommended": "Recomendados",
    "tvLabel": "TV-En Vivo",
    "radioLabel": "Radio-En Vivo"
  }
}
</i18n>
