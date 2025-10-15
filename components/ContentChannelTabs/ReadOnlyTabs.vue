<template>
  <div>
    <b-tab-item :label="$tc('category', 2)">
      <section
        v-show="!categories || !categories.length"
        class="section column is-12 p-3"
      >
        <div class="content has-text-grey has-text-centered">
          <p>
            <b-icon icon="emoticon-sad" size="is-large"></b-icon>
          </p>
          <p>{{ $t('noDataMssg') }}</p>
        </div>
      </section>
      <div
        v-for="(category, index) in categories"
        :key="index"
        class="columns is-mobile"
      >
        <div class="column is-12" :class="{ 'px-1': !isMobile }">
          <h1 class="title is-3 has-text-light mt-4">
            {{ category.name }}
          </h1>
          <reel-hooper
            :data-url="`contentchannel/${contentChannel.id}/Publication/?filters=categoryId==${category.id}`"
            :has-custom-navigation="true"
            buttons-size="is-large"
            class="column is-12 py-0 my-3"
            style="height: 85%"
          >
            <template #item="item">
              <card-publication
                :has-item-actions="false"
                :show-titles-on-side="false"
                :item="item"
                class="is-text-white is-in-carousel p-1"
              ></card-publication>
            </template>
          </reel-hooper>
        </div>
      </div>
    </b-tab-item>
    <b-tab-item :label="$tc('publication', 2)">
      <publications-tab
        :url="`/contentchannel/${contentChannel.id}/publication`"
        :custom-class="customClass"
      />
    </b-tab-item>
  </div>
</template>

<script>
import ReelHooper from '@/components/Reel'
import utilitiesMixin from '~/mixins/utilitiesMixin'
import CardPublication from '~/components/Cards/CardPublication.vue'
import PublicationsTab from '~/components/ContentChannelTabs/PublicationsTab.vue'

export default {
  name: 'ReadOnlyTabs',
  components: { ReelHooper, CardPublication, PublicationsTab },
  mixins: [utilitiesMixin],
  props: {
    contentChannel: {
      type: Object,
      default: undefined
    }
  },
  data() {
    return {
      categories: [],
      publications: [],
      n: 0
    }
  },
  computed: {
    isMobile() {
      return this.$mq === 'mobile'
    },
    publicationUrl() {
      return `/Publication`
    },
    customClass() {
      return {
        'column is-12 is-text-white': this.$mq === 'mobile',
        'column is-6 is-text-white': this.$mq === 'tablet',
        'column is-4 is-text-white': this.isDesktop,
        'column is-3 is-text-white': this.isFullHD
      }
    }
  },
  mounted() {
    this.loadCategory()
  },
  methods: {
    async loadCategory() {
      const responseCategory = await this.$axios.get(
        `/contentchannel/${this.contentChannel.id}/ContentChannelCategory?Filters=PublicationCount>0`
      )
      this.categories = responseCategory.data.results
    },
    goToPublication(publicationId) {
      this.$router.push('/publication/' + publicationId)
    },
    goToContentsChannel(id) {
      this.$router.push('/contentChannel/' + id)
    }
  }
}
</script>

<style></style>
