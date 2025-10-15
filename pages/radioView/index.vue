<template>
  <div style="height: 100%">
    <section class="section is-main-section backimg is-channel-section">
      <div class="columns is-multiline">
        <div class="columns column is-12 m-0 p-0">
          <div class="p-3 column is-8">
            <p class="title is-text-white is-3 pt-2">
              {{ $t('titleLabel') }}
            </p>
          </div>
          <div class="p-3 column is-4 columns is-mobile">
            <b-field id="searcher" class="column is-12 m-0">
              <b-input
                v-model="searchText"
                class="transparent"
                custom-class="is-text-white"
                :placeholder="$t('search')"
                rounded
                type="search"
                icon="magnify"
                icon-clickable
                @keyup.enter.native="searchIconClick"
                @icon-click="searchIconClick"
              >
              </b-input>
            </b-field>
            <!-- <div
              class="
                column
                columns
                is-2 is-text-white is-align-items-center is-mobile
              "
            >
              <div class="is-flex" @click="viewChange(true)">
                <b-icon
                  class="column is-flex is-clickable"
                  :type="itemView ? 'is-primary' : ''"
                  icon="view-module"
                  size="is-medium"
                >
                </b-icon>
              </div>
              <div class="is-flex" @click="viewChange(false)">
                <b-icon
                  class="column is-flex is-clickable"
                  :type="!itemView ? 'is-primary' : ''"
                  icon="view-list"
                  size="is-medium"
                >
                </b-icon>
              </div>
            </div> -->
          </div>
        </div>
        <hr class="custom-white-bkg my-3" />
      </div>
      <div v-if="itemView" class="columns is-multiline is-justified-center">
        <publication-skeleton :active="loading" :publications-number="10" />
        <div v-if="!loading" class="publications-content" style="width: 100%">
          <infinite-loading-container
            :component="Item"
            :wrapper="{
              class: {
                'columns is-multiline m-3': true
              }
            }"
            :to-load-size="10"
            :data-url="publicationUrl"
            class="has-custom-scroll"
            max-height="80vh"
          />
        </div>
      </div>
      <div v-else>
        <content-channel :is-readonly="true" />
      </div>
    </section>
  </div>
</template>

<script>
import CardPublication from '@/components/Cards/CardPublication.vue'
import PublicationSkeleton from '~/components/PublicationSkeleton.vue'
import InfiniteLoadingContainer from '~/components/InfiniteLoadingContainer.vue'
import utilitiesMixin from '~/mixins/utilitiesMixin'

export default {
  auth: false,
  name: 'Recent',
  components: {
    PublicationSkeleton,
    InfiniteLoadingContainer
  },
  mixins: [utilitiesMixin],
  data() {
    return {
      itemView: 'true',
      loading: false,
      error: false,
      itemsPublication: [],
      searchText: null,
      search: false
    }
  },
  head() {
    return {
      title: this.$config.appName
    }
  },
  computed: {
    publicationUrl() {
      return this.search
        ? `/Publication?Filters=MediaType==0,StreamType==0&SearchText=${this.searchText}`
        : '/Publication?Filters=MediaType==0,StreamType==0'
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
        type: CardPublication,
        props: {
          hasItemActions: false,
          class: this.customClass,
          showTitlesOnSide: false,
          itemPropNames: {
            image: 'presentationImagePath',
            subtitle: 'description'
          }
        }
      }
    }
  },
  watch: {
    searchText(newVal) {
      if (newVal === '' || !newVal) this.search = false
    },
    $mq(newVal) {
      this.Item.props.customClass = this.customClass
    }
  },
  created() {
    this.customizeHomeStyles()
  },
  mounted() {
    this.Item.props.customClass = this.customClass
  },
  beforeDestroy() {
    document.documentElement.classList.remove('has-white-footer')
  },
  methods: {
    searchIconClick() {
      this.search = this.searchText && this.searchText !== ''
    },
    async loadPublication() {
      await this.$axios
        .get(this.publicationUrl)
        .then((response) => {
          this.itemsPublication = response.data.results
          this.error = false
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: this.$t('genericError', { error }),
            type: 'is-danger'
          })
          // this.error = true
        })
    },
    customizeHomeStyles() {
      document.documentElement.classList.add('has-white-footer')
    },
    goToPublication(publicationId) {
      this.$router.push('/publication/' + publicationId)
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
<i18n>
{
  "en": {
    "titleLabel": "Radio-In Live",
    "radioLabel": "Radio"
  },
  "es": {
    "titleLabel": "Radio-En Vivo",
    "radioLabel": "Radio"
  }
}
</i18n>
