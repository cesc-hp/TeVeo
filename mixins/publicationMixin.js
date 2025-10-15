import {
  TextComponent,
  TextAreaComponent,
  TYPE_TEXT,
  TYPE_NUMBER,
  TYPE_FULLDATETIME,
  AdvancedFilterComponent
} from 'premium-tesh-ui-lib'
import { mapGetters } from 'vuex'
import mediaMixin from './mediaMixin'
import UltraFileUploader from '~/components/Inputs/UltraFileUploader.vue'
import CategoryListInput from '~/components/Inputs/CategoryListInput.vue'
import categoryMixin from '~/mixins/categoryMixin'
import AdvancedCropper from '~/components/Inputs/AdvancedCropper.vue'

export default {
  mixins: [categoryMixin, mediaMixin],
  data() {
    return {
      filterForm: {
        PublicationFilter: {
          title: this.$t('cardTitle'),
          icon: 'television-classic',
          fields: {
            Tittle: {
              fieldType: TYPE_TEXT,
              label: this.$t('tittleLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('tittleLabel').toLowerCase()
              }),
              activeOperator: '=='
            },
            Description: {
              fieldType: TYPE_TEXT,
              label: this.$t('descriptionLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('descriptionLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            }
          }
        },
        PropertiesFilter: {
          title: this.$t('propertiesLabel'),
          icon: 'newspaper-variant-outline',
          fields: {
            Likes: {
              fieldType: TYPE_NUMBER,
              default: 0,
              label: this.$t('likesLabel')
            },
            Dislikes: {
              fieldType: TYPE_NUMBER,
              default: 0,
              label: this.$t('dislikesLabel')
            },
            Visits: {
              fieldType: TYPE_NUMBER,
              default: 0,
              label: this.$t('visitsLabel')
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
        Tittle: 'tittle',
        Description: 'description',
        Dislikes: 'dislikes',
        Likes: 'likes',
        Visits: 'visits'
      },
      categorySave: []
    }
  },
  created() {
    this.CategoryForm.contentChannelId.default = this.contentChannelId
  },
  computed: {
    ...mapGetters({ mediaInfo: 'mediaProgressInfo' }),
    PublicationForm() {
      return {
        id: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        contentChannelId: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: true
          },
          save: () => {
            return this.contentChannelId
          }
        },
        presentationImagePath: {
          type: AdvancedCropper,
          default: '',
          'field-wrapper': {
            class: 'is-12'
          },
          'field-input': {
            placeholder: this.$t('placeholder', {
              key: this.$t('thumbnail').toLowerCase()
            }),
            isRequired: true,
            expanded: true,
            aspectRatio: 16 / 9,
            imageRestriction: 'stencil',
            uploadWithUppy: true
          },
          events: {
            'image-uploaded': (f) => {
              this.PublicationForm.presentationImagePath.value = f.displayPath
                ? f.displayPath.replace(
                    '/files/',
                    this.$store.state.APP_IMAGE_URL
                  ) + '.webp'
                : ''
            }
          }
        },
        title: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('title'),
            placeholder: this.$t('placeholder', {
              key: this.$t('title').toLowerCase()
            })
          }
        },
        description: {
          type: TextAreaComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('descriptionLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('descriptionLabel').toLowerCase()
            }),
            rows: 1,
            isRequired: false
          }
        },
        categories: {
          type: CategoryListInput,
          default: [],
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$tc('category', 2),
            placeholder: this.$t('placeholder', {
              key: this.$tc('category', 1)
            }),
            dataUrl:
              '/contentchannel/' +
              this.contentChannelId +
              '/ContentChannelCategory',
            appendToBody: true,
            isAutocomplete: true,
            field: 'name',
            openOnFocus: true,
            form: this.CategoryForm,
            isRequired: false,
            showButtonModal: true
          },
          render: (v) => {
            const cats = []
            if (v !== undefined && v !== null) {
              v.forEach((item) =>
                cats.push({
                  id: item.contentChannelCategoryId,
                  name: item.contentChannelCategoryName
                })
              )
            }
            return cats
          },
          save: (v) => {
            const cats = []
            if (v !== null) {
              v.forEach((item) =>
                cats.push({ contentChannelCategoryId: item.id })
              )
            }
            return cats
          }
        },
        media: {
          type: UltraFileUploader,
          default: null,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: true,
            label: this.$t('mediasLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('mediasLabel').toLowerCase()
            }),
            maxNumberOfFiles: 1,
            showClearIcon: false,
            optionId: 'id',
            optionName: 'mediaTitle',
            dataUrl:
              '/contentchannel/' +
              this.contentChannelId +
              '/ContentChannelMedia',
            allowedFileTypes: ['video/*', 'audio/*'],
            tusEndpoint: '/files',
            filterModalWidth: 650,
            filtersDefs: {
              title: this.$t('mediasLabel'),
              isInModal: true,
              form: this.FilterFormMedia
            },
            filterResultsDefs: {
              title: this.$t('mediasLabel'),
              headerIcon: 'image',
              vtable: {
                headers: this.HeadersMedia
              }
            },
            metaFieldsForm: {
              Name: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('nameLabel'),
                  showClearIcon: true
                },
                operators: ['==', '@=*'],
                activeOperator: '=='
              },
              Description: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('descriptionLabel'),
                  showClearIcon: true
                },
                operators: ['==', '@=*'],
                activeOperator: '=='
              },
              Category: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('categoryLabel'),
                  showClearIcon: true
                },
                operators: ['==', '@=*'],
                activeOperator: '=='
              }
            },
            tooltipSave: this.$t('tooltipSaveMedia')
          },
          save: (v) => {
            if (v && typeof v === 'object') {
              this.PublicationForm.mediaId.value = v.mediaId
              this.PublicationForm.mediaTitle.value = v.Name
              this.PublicationForm.mediaDescription.value = v.Description
              this.PublicationForm.aspectRatio.value = v.Ratio
              this.PublicationForm.resolution.value = v.Resolution
              this.PublicationForm.duration.value = v.Duration
              this.PublicationForm.sourcePath.value = v.DisplayPath
              this.PublicationForm.mediaType.value = v.MediaType
            }

            return v.mediaTitle || v.Name || v
          }
        },
        mediaId: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          value: null
        },
        mediaTitle: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          render: (v) => {
            if (v) this.PublicationForm.media.value = v
          },
          value: ''
        },
        sourcePath: {
          type: null,
          value: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        duration: {
          type: null,
          value: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        aspectRatio: {
          type: null,
          value: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        resolution: {
          type: null,
          value: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        mediaType: {
          type: null,
          value: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        mediaDescription: {
          type: null,
          value: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        }
      }
    }
  },
  watch: {
    mediaInfo(newVal) {
      // eslint-disable-next-line no-console
      console.log('Media:', newVal)
    }
  },
  methods: {
    goToPublication(id) {
      this.$router.push('/publication/' + id)
    },
    showFilterForm() {
      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: this.filterForm,
          isInModal: true,
          filterType: 'publication',
          stickyInside: true,
          locale: this.$i18n.locale,
          cardTitle: this.$t('cardTitle'),
          cardSubtitle: this.$t('filter'),
          enableAdvancedSearch: false,
          modalWidth: 700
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
      str = this.urlFilters(this.queries, this.filtersConstants, 'publication')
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
    }
  }
}
