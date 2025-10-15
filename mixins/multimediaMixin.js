import {
  TYPE_TEXT,
  TYPE_FULLDATETIME,
  DynamicForm,
  AdvancedFilterComponent
} from 'premium-tesh-ui-lib'
import mediaMixin from './mediaMixin'
import categoryMixin from '~/mixins/categoryMixin'

export default {
  mixins: [categoryMixin, mediaMixin],
  data() {
    return {
      filterForm: {
        MediaFilter: {
          title: this.$t('mediasLabel'),
          icon: 'pump',
          fields: {
            MediaTitle: {
              fieldType: TYPE_TEXT,
              label: this.$t('nameLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('nameLabel').toLowerCase()
              }),
              activeOperator: '=='
            }
          }
        },
        UsersFilter: {
          title: this.$t('users'),
          icon: 'account-group',
          form: {
            CreatedBy: {
              fieldType: TYPE_TEXT,
              label: this.$t('createdBy'),
              placeholder: this.$t('placeholder', {
                key: this.$t('createdBy').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            ModifiedBy: {
              fieldType: TYPE_TEXT,
              label: this.$t('modifiedBy'),
              placeholder: this.$t('placeholder', {
                key: this.$t('modifiedBy').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            }
          }
        },
        DatesFilter: {
          title: this.$tc('date', 2),
          icon: 'calendar',
          form: {
            CreatedDate: {
              fieldType: TYPE_FULLDATETIME,
              label: this.$t('createDateTime'),
              placeholder: this.$t('placeholder', {
                key: this.$t('createDateTime').toLowerCase()
              }),
              value: null
            },
            ModifiedDate: {
              fieldType: TYPE_FULLDATETIME,
              label: this.$t('modifyDateTime'),
              placeholder: this.$t('placeholder', {
                key: this.$t('modifyDateTime').toLowerCase()
              }),
              value: null
            }
          }
        }
      },
      filters: '',
      filtersConstants: {
        Tittle: 'tittle'
      },
      tries: 3,
      loading: false
    }
  },
  methods: {
    goToPublication(id) {
      this.$router.push('/publication/' + id)
    },
    showAddModal() {
      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.categoryForm,
          isInModal: true,
          locale: this.$i18n.locale,
          cardTitle: this.$tc('categoryLabel'),
          cardSubtitle: this.$t('create', { element: '' }),
          cardWidth: 700,
          preventSubmit: false,
          closeOnSubmit: false,
          editionMode: false,
          submitUrl:
            '/contentchannel/' +
            this.contentChannelId +
            '/ContentChannelCategory'
        },
        hasModalCard: true,
        destroyOnHide: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    showFilterForm() {
      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: this.filterForm,
          isInModal: true,
          filterType: 'multimedia',
          stickyInside: true,
          locale: this.$i18n.locale,
          cardTitle: this.$t('mediasLabel'),
          cardSubtitle: this.$t('filter'),
          enableAdvancedSearch: false,
          modalWidth: 850
        },
        events: {
          'filters-updated': this.updateFilters,
          'count-results': (q) => this.countResults(q, this.getBasePath),
          'clear-filters': this.resetForm,
          'filters-count': (v) => (this.filtersCount = v)
        },
        hasModalCard: true,
        destroyOnHide: true,
        trapFocus: true
      })
    },
    updateFilters(queries) {
      this.queries = { ...this.queries, ...queries }
      this.filters = this.generateUrlFilters()
    },
    generateUrlFilters() {
      const array = []
      let str = ''

      // Spread date filters from normal ones
      const dateQueries = {}
      dateQueries.CreatedDate = { ...this.queries.CreatedDate }
      dateQueries.ModifiedDate = { ...this.queries.ModifiedDate }
      delete this.queries.CreatedDate
      delete this.queries.ModifiedDate

      // Generate standar filters
      str = this.urlFilters(this.queries, this.filtersConstants, 'multimedia')
      array.push(str)

      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'CreatedDate',
          'CreatedDate',
          dateQueries,
          this.filtersConstants
        )
      )

      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'ModifiedDate',
          'ModifiedDate',
          dateQueries,
          this.filtersConstants
        )
      )
      return array.join(',')
    },
    resetForm() {
      this.filters = ''
    },
    // Get all media Info and metadata from endpoint after media Upload
    getMediaInfo(files, URL) {
      if (files) {
        this.loading = true
        // After max number of tries perform request for Media Info
        // Keep tracking notification to know media status
        if (this.tries > 0) {
          // Get all files Ids uploaded by Uppy and GET MedaInfo
          let filters = ``
          if (files && files.length) {
            filters = '?Filters=fileId=='
            files.forEach((f, index) => {
              filters += `${index > 0 ? '|' : ''}${f.id}`
            })
          } else if (typeof files === 'object') filters = `/${files.id}`
          this.$axios
            .get(`${URL}${filters}`)
            .then((response) => {
              const data = response.data.results || response.data
              this.tries = 3
              this.postMedias(
                data,
                `contentchannel/${this.contentChannelId}/ContentChannelMedia`
              )
            })
            .catch((error) => {
              // eslint-disable-next-line no-console
              console.log(error)
              setTimeout(() => {
                this.tries--
                this.getMediaInfo(files, URL)
              }, 1000)
            })
        } else this.loading = false
      }
    },
    // Upload medias to CChannel
    postMedias(medias, url) {
      let temp = []
      if (medias && Array.isArray(medias)) {
        temp = medias.map(function (m) {
          return m.id
        })
        const arr = []
        temp.forEach((element) => {
          arr.push({ mediaEntityId: element.id })
        })
        temp = arr
      } else temp = { mediaEntityId: medias.id }
      this.$axios
        .post(url, temp)
        .then((response) => {
          const data = response.data.results || response.data
          // eslint-disable-next-line no-console
          console.log(data)
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: this.$t('mediaError'),
            type: 'is-danger'
          })
          // eslint-disable-next-line no-console
          console.error(error)
        })
        .finally(() => {
          this.loading = false
        })
    }
  }
}
