<template>
  <div
    :id="containerId || `infinite-loading-${_uid}`"
    class="infinite-loading-container"
  >
    <slot />
    <section
      v-show="(!currentItems || !currentItems.length) && !loading"
      class="section column is-12 p-3"
    >
      <div class="content has-text-grey has-text-centered">
        <p>
          <b-icon icon="emoticon-sad" size="is-large"></b-icon>
        </p>
        <p>{{ $t('noDataMssg') }}</p>
      </div>
    </section>
    <div v-if="component" v-bind="wrapper">
      <template v-for="(item, index) in currentItems">
        <component
          :is="component.type"
          :key="index"
          :item="item"
          :index="index"
          v-bind="component.props"
          v-on="component.events"
        />
      </template>
      <!-- <p v-show="noMoreData" class="no-more-data">{{ $t('noMoreData') }}</p> -->
    </div>
    <div class="infinite-loading-footer">
      <b-loading
        v-model="loading"
        :is-full-page="false"
        :can-cancel="false"
      ></b-loading>
    </div>
  </div>
</template>

<script>
export default {
  name: 'InfiniteLoadingContainer',
  props: {
    containerId: {
      type: String,
      default: undefined
    },
    component: {
      type: Object,
      default: undefined
    },
    wrapper: {
      type: Object,
      default: () => {}
    },
    maxWidth: {
      type: String,
      default: undefined
    },
    maxHeight: {
      type: String,
      default: undefined
    },
    dataUrl: {
      type: String,
      default: undefined
    },
    searchParam: {
      type: String,
      default: 'SearchText'
    },
    items: {
      type: Array,
      default: () => []
    },
    loadRetries: {
      type: Number,
      default: 0
    },
    toLoadSize: {
      type: Number,
      default: 5
    },
    totalPagesProp: {
      type: String,
      default: 'total'
    },
    scrollHorizontal: {
      type: Boolean,
      default: false
    },
    pageSizeProp: {
      type: String,
      default: 'PageSize'
    },
    pageProp: {
      type: String,
      default: 'Page'
    }
  },
  data() {
    return {
      dataItems: [],
      loading: false,
      realoading: false,
      page: 0,
      totalPages: 1,
      totalElements: 0,
      retry: 0
    }
  },
  computed: {
    noMoreData() {
      return this.page >= this.pages && this.currentItems.length > 0
    },
    // Calculate total elements in pagination
    totalItems() {
      const count = this.dataUrl ? this.totalElements : this.items.length
      return count
    },
    pages() {
      return this.dataUrl
        ? this.totalPages
        : Math.ceil(this.items.length / this.toLoadSize)
    },
    currentItems() {
      const page = this.page || 1
      const end =
        this.totalItems > this.toLoadSize
          ? this.toLoadSize * page
          : this.toLoadSize

      return this.dataUrl ? this.dataItems : this.items.slice(0, end)
    }
  },
  watch: {
    dataUrl(newVal, oldVal) {
      if (newVal) {
        this.realoading = oldVal === ''
        if (oldVal && oldVal.includes(this.searchParam)) this.dataItems = []
        this.loadMore()
      }
    },
    toLoadSize(newVal) {
      if (newVal) this.loadMore()
    }
  },
  mounted() {
    this.retry = this.loadRetries
    // Detect when scrolled to bottom.
    const listElm = document.querySelector(
      `#${this.containerId || `infinite-loading-${this._uid}`}`
    )
    listElm.style.cssText = `max-height:${this.maxHeight || 'auto'};max-width:${
      this.maxWidth || 'auto'
    }`
    listElm.addEventListener('scroll', (e) => {
      if (this.scrollHorizontal) {
        if (listElm.scrollLeft + listElm.clientWidth >= listElm.scrollWidth) {
          this.loadMore()
        }
      } else if (
        listElm.scrollTop + listElm.clientHeight >=
        listElm.scrollHeight
      ) {
        this.loadMore()
      }
    })

    // Initially load some items.
    this.loadMore()
  },
  methods: {
    loadMore() {
      const isFiltering =
        this.dataUrl && this.dataUrl.includes(this.searchParam)
      if (
        this.dataUrl &&
        (!this.noMoreData || isFiltering || this.realoading)
      ) {
        if (!this.realoading) this.page++
        this.loading = true

        let url = `${this.dataUrl}${this.dataUrl.includes('?') ? '&' : '?'}${
          this.pageSizeProp
        }=${this.toLoadSize}`
        url += !isFiltering ? `&${this.pageProp}=${this.page}` : ''

        this.$axios
          .get(url)
          .then((response) => {
            this.totalPages = response.data[this.totalPagesProp] || 1
            this.totalElements = response.data.records || 0
            if (isFiltering || this.reloading) this.dataItems = []
            this.dataItems = this.dataItems.concat(
              response.data.results || response.data
            )
            this.retry = this.loadRetries
          })
          .catch((error) => {
            if (this.retry > 0) {
              this.retry--
              this.page--
              this.loading = true
              setTimeout(() => {
                this.loadMore()
              }, 2000)
            }
            // eslint-disable-next-line no-console
            else console.log(error)
          })
          .finally(() => {
            this.loading = false
            if (isFiltering) {
              this.page = 0
            }
            this.$emit('items-available', this.totalElements)
          })
      } else {
        this.page++
      }
    }
  }
}
</script>
