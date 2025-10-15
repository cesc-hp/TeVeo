<template>
  <card-titled-picture
    :item="item"
    :has-item-actions="hasItemActions"
    :is-loading="isLoading"
    image-ratio="16by9"
    image-class="publication-image"
    :show-titles-on-side="showTitlesOnSide"
    :item-prop-names="{
      image: 'presentationImagePath',
      subtitle: 'description'
    }"
    class="publication"
    :custom-class="customClass"
    :on-item-title-click="goToPublication"
    :on-item-click="goToPublication"
    :show-subtitle="false"
  >
    <template #picture-extra-addons>
      <b-tag
        v-if="item.streamType === 0"
        icon="broadcast"
        type="is-danger is-light"
        style="position: absolute; top: 0.4rem; left: 0.2rem"
        >{{ $t('live') }}</b-tag
      >
      <!-- <b-tag
        icon="eye"
        type="is-primary is-light"
        style="position: absolute; bottom: 0.2rem; right: 0.2rem"
        >{{ item.reproductionsCount }}</b-tag
      > -->
    </template>
    <template #item-shadow-content>
      <div class="right-actions">
        <b-button
          icon-left="pencil"
          class="mr-1 mb-1 icon-only"
          size="is-small"
          @click.stop="$emit('edit', item.id)"
        />
        <b-button
          icon-left="trash-can"
          class="icon-only mr-1"
          size="is-small"
          @click.stop="$emit('delete', item, $attrs.index)"
        />
      </div>
    </template>
    <template #extra-titles-content>
      <span style="display: grid">
        <n-link :to="`/contentChannel/${item.contentChannelId}`" no-prefetch>{{
          item.contentChannelName
        }}</n-link>
        <b-tooltip
          v-if="item.streamType !== 0"
          :label="publicatedAt"
          type="is-dark"
        >
          {{ viewInfo }} - {{ lastView }}
        </b-tooltip>
        <b-tooltip v-else :label="publicatedAt" type="is-dark">
          {{ viewInfo }} - {{ $t('live').toUpperCase() }}
        </b-tooltip>
      </span>
    </template>
  </card-titled-picture>
</template>

<script>
import dayjs from 'dayjs'
import CardTitledPicture from '~/components/Cards/CardTitledPicture.vue'
require('dayjs/locale/es')
const relativeTime = require('dayjs/plugin/relativeTime')
// const duration = require('dayjs/plugin/duration')
// dayjs.extend(duration)
dayjs.extend(relativeTime)

export default {
  name: 'CardPublication',
  components: { CardTitledPicture },
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    hasItemActions: {
      type: Boolean,
      default: false
    },
    showTitlesOnSide: {
      type: Boolean,
      default: false
    },
    itemPropNames: {
      type: Object,
      default: undefined
    },
    customClass: {
      type: [String, Object],
      default: ''
    },
    onItemTitleClick: {
      type: Function,
      default: undefined
    }
  },
  data() {
    return {}
  },
  computed: {
    viewInfo() {
      return this.item.areViewingCount > 0
        ? this.item.areViewingCount > 1
          ? this.$tc('viewing', this.item.areViewingCount, {
              n: this.item.areViewingCount
            })
          : this.$tc('viewing', this.item.areViewingCount)
        : this.item.reproductionsCount > 1
        ? this.$tc('viewed', this.item.reproductionsCount, {
            n: this.item.reproductionsCount
          })
        : this.$tc('viewed', this.item.reproductionsCount)
    },
    lastView() {
      return dayjs(this.item.createdDate).fromNow()
    },
    publicatedAt() {
      return this.$t('publicated', {
        date: dayjs(this.item.createdDate).format('D MMMM YYYY H:m:s a')
      })
    }
  },
  created() {
    dayjs.locale(this.$i18n.locale)
  },
  methods: {
    goToPublication(publicationId) {
      if (this.item) this.$router.push(`/publication/` + publicationId)
    },
    goToCChannel() {
      if (this.item)
        this.$router.push(`/contentChannel/` + this.item.contentChannelId)
    }
  }
}
</script>
<i18n>
{
  "en": {
    "viewing": "Nobody es viewing | 1 is viewing | {n} are viewing",
    "viewed": "Not seen yet | 1 view | {n} views",
    "lastView": "a {t} ago | {n} {t} ago",
    "publicated": "Publicated at {date}"
  },
  "es": {
    "viewing": "Nadie está viendo | 1 está viendo | {n} están viendo",
    "viewed": "Ninguna vista | 1 vista | {n} vistas",
    "lastView": "hace 1 {t} | hace {n} {t}",
    "publicated": "Publicado el {date}"
  }
}
</i18n>
