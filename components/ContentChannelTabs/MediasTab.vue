<template>
  <div class="media-tab">
    <publication-skeleton
      :active="loading"
      :publications-number="skeletonsNumber"
    />
    <div v-if="!editionMode && !loading" class="media-tab-content">
      <infinite-loading-container
        :component="Item"
        :wrapper="{ class: 'columns is-flex is-multiline m-3' }"
        :to-load-size="3"
        :data-url="url"
        :items="items"
        class="has-custom-scroll"
        :max-height="maxHeight"
        :max-width="maxWidth"
      >
      </infinite-loading-container>
    </div>
    <div v-else-if="!loading">
      <infinite-loading-container
        :component="Item"
        :wrapper="{ class: 'columns is-flex is-multiline m-3' }"
        :to-load-size="3"
        :data-url="url"
        :items="items"
        class="has-custom-scroll"
        :max-height="maxHeight"
        :max-width="maxWidth"
      >
      </infinite-loading-container>
      <!-- </div> -->
    </div>
  </div>
</template>

<script>
import PublicationSkeleton from '@/components/PublicationSkeleton.vue'
import MediaCard from '~/components/Cards/CardMedia.vue'
import InfiniteLoadingContainer from '~/components/InfiniteLoadingContainer.vue'

export default {
  name: 'CategoriesTab',
  components: {
    // CategoryCard,
    PublicationSkeleton,
    InfiniteLoadingContainer
  },
  props: {
    items: {
      type: Array,
      default: () => []
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    customClass: {
      type: [String, Object],
      default: ''
    },
    skeletonsNumber: {
      type: Number,
      default: 6
    },
    maxHeight: {
      type: String,
      default: undefined
    },
    maxWidth: {
      type: String,
      default: undefined
    },
    editionMode: {
      type: Boolean,
      default: false
    },
    url: {
      type: String,
      default: undefined
    }
  },
  data() {
    return {
      loading: false,
      Item: {
        type: MediaCard,
        props: {
          customClass: 'column p-0 m-2 fadeIn animated faster',
          hasItemActions: this.editionMode && this.$auth.loggedIn,
          itemPropNames: {
            title: 'mediaTitle'
          }
        },
        events: {
          associate: (media) => this.$emit('associateMedia', media),
          share: (media) => this.$emit('shareMedia', media)
        }
      }
    }
  },
  watch: {
    isLoading(newVal) {
      this.loading = newVal
    }
  }
}
</script>

<style></style>
