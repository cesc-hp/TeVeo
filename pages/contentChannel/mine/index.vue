<template>
  <div style="height: 100%">
    <section class="section is-main-section channel-view backimg">
      <div class="columns is-multiline is-flex">
        <div class="column is-8">
          <p class="title is-text-white is-3 pt-2">
            {{ $t('myChannels') }}
          </p>
        </div>
        <div class="p-3 column is-4 is-flex" style="align-items: end">
          <b-field id="searcher" class="m-0" style="width: 100%">
            <b-input
              v-model="searchText"
              class="transparent"
              custom-class="is-text-white"
              :placeholder="$t('search')"
              rounded
              type="search"
              icon="magnify"
              icon-clickable
              @keyup.enter.native="searchData"
              @icon-click="searchData"
            >
            </b-input>
          </b-field>
          <div
            class="is-text-white is-align-items-center is-mobile is-flex mr-3"
          >
            <b-icon
              class="is-clickable"
              :type="itemView ? 'is-primary' : ''"
              icon="view-module"
              size="is-medium"
              @click.native="viewChange(true)"
            >
            </b-icon>
            <b-icon
              class="is-clickable"
              :type="!itemView ? 'is-primary' : ''"
              icon="view-list"
              size="is-medium"
              @click.native="viewChange(false)"
            >
            </b-icon>
          </div>
          <b-field
            v-if="loggedIn"
            grouped
            position="is-right"
            class="mb-0 pb-1"
            style="align-self: center"
          >
            <b-button
              style="align-self: center; cursor: pointer"
              type="is-info is-light"
              icon-left="plus"
              class="ml-1 icon-only fadeIn animated faster"
              :class="{ 'expand-hover': !isMobileOrTablet }"
              @click.stop="addOrEditCChannel(null)"
              >{{ $t('request', { element: $tc('channelLabel') }) }}</b-button
            >
          </b-field>
        </div>
        <hr class="custom-white-bkg my-3 mt-1" />
        <infinite-loading-container
          v-if="itemView"
          :component="Item"
          :wrapper="{ class: 'columns is-multiline m-3' }"
          :to-load-size="10"
          :data-url="mineChannelUrl"
          class="has-custom-scroll is-fullwidth"
          max-height="80vh"
        />
        <content-channel v-else :is-user-cchannels="true" style="width: 100%" />
      </div>
    </section>
  </div>
</template>

<script>
import CardTitledPicture from '@/components/Cards/CardTitledPicture'
import InfiniteLoadingContainer from '~/components/InfiniteLoadingContainer.vue'
import ContentChannel from '~/pages/contentChannel/index.vue'
import utilitiesMixin from '~/mixins/utilitiesMixin'

export default {
  name: 'ContentChannelList',
  components: { InfiniteLoadingContainer, ContentChannel },
  mixins: [utilitiesMixin],
  middleware: 'guest',
  data() {
    return {
      itemView: true,
      searchText: null,
      search: false
    }
  },
  computed: {
    mineChannelUrl() {
      return this.search
        ? `/ContentChannelroot/usercontentchannels?SearchText=${this.searchText}`
        : `/ContentChannelroot/usercontentchannels`
    },
    customClass() {
      return {
        'column is-12 is-text-white': this.$mq === 'mobile',
        'column is-6 is-text-white': this.$mq === 'tablet',
        'column is-4 is-text-white': this.isDesktop,
        'column is-3 is-text-white': this.isFullHD
      }
    },
    Item() {
      return {
        type: CardTitledPicture,
        props: {
          showTitlesOnSide: true,
          isRounded: true,
          itemPropNames: {
            image: 'logoPath',
            subtitle: 'description',
            title: 'name'
          },
          class: this.customClass,
          onItemClick: this.goToContentChannel,
          onItemTitleClick: this.goToContentChannel
        }
      }
    }
  },
  watch: {
    searchText(newVal) {
      if (newVal === '' || !newVal) this.search = false
    }
  },
  methods: {
    addOrEditCChannel(id = null) {
      // For testing
      this.$router.push(`/contentChannel/new-edit/${id || ''}`)
    },
    searchData() {
      this.search = this.searchText && this.searchText !== ''
    },
    goToContentChannel(channelId) {
      this.$router.push('/contentChannel/' + channelId)
    },
    viewChange(val) {
      if (val) {
        this.itemView = true
      } else {
        this.itemView = false
      }
    }
  }
}
</script>
