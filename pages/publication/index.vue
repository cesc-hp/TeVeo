<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="publication"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="publicationDefs"
      >
        <template #right-extra-header-content>
          <b-tooltip type="is-primary" :label="$t('filter')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="publicationDefs.vbuttons.roundedButtons"
              :outlined="publicationDefs.vbuttons.outlinedButtons"
              icon-left="filter"
              type="is-primary is-light"
              @click="showFilterForm"
            />
          </b-tooltip>
        </template>
        <template #extra-row-buttons="record">
          <b-tooltip
            type="is-danger"
            :label="$t('deleteButton')"
            size="is-small"
          >
            <b-button
              class="table-buttons"
              :rounded="true"
              :outlined="false"
              icon-left="delete"
              type="is-danger"
              @click="deletePublication(record.record)"
            />
          </b-tooltip>
          <b-tooltip type="is-white" :label="$t('goTo')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="true"
              :outlined="false"
              icon-left="arrow-right-top"
              type="is-white"
              @click="goToPublication(record.record.id)"
            />
          </b-tooltip>
        </template>
      </server-table-component>
      <custom-dialog ref="cdialog" />
    </section>
  </div>
</template>

<script>
import {
  DateColumnComponent,
  MediaVisualizerColumnComponent,
  GenericFiltersMixin
} from 'premium-tesh-ui-lib'
import publicationMixin from '~/mixins/publicationMixin'

export default {
  name: 'Publication',
  mixins: [GenericFiltersMixin, publicationMixin],
  middleware: 'guest',
  data() {
    return {
      publicationDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$t('visualize'),
              value: '',
              align: 'left',
              sortable: false,
              custom: true,
              render: {
                type: MediaVisualizerColumnComponent,
                props: {
                  showDisplayButton: true,
                  fallbackMimeType: 'audio/ogg',
                  locale: this.$i18n.locale || 'es',
                  basePath: this.$store.state.APP_BASE_URL
                },
                rendervalue: (v) => {
                  return v
                    ? {
                        title: v.title,
                        media: v.mediaPatch,
                        preview: v.presentationImagePath || undefined
                      }
                    : ''
                }
              }
            },
            {
              text: this.$t('tittleLabel'),
              value: 'title',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('descriptionLabel'),
              value: 'description',
              align: 'left',
              sortable: true
            },
            {
              text: this.$tc('contentChannelLabel', 1),
              value: 'contentChannelName',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('likesLabel'),
              value: 'likes',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('dislikesLabel'),
              value: 'dislikes',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('visitsLabel'),
              value: 'visitsCount',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('areViewingLabel'),
              value: 'areViewingCount',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('createdBy'),
              value: 'createdBy',
              align: 'left',
              sortable: true,
              custom: true,
              rendervalue: (value) => {
                return value || '---'
              }
            },
            {
              text: this.$t('createDateTime'),
              value: 'createdDate',
              align: 'left',
              sortable: true,
              render: {
                type: DateColumnComponent,
                props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
                rendervalue: (value) => {
                  return value || '---'
                }
              }
            },
            // {
            //   text: this.$t('modifiedBy'),
            //   value: 'modifiedBy',
            //   align: 'left',
            //   sortable: true,
            //   custom: true,
            //   rendervalue: (value) => {
            //     return value || '---'
            //   }
            // },
            {
              text: this.$t('modifyDateTime'),
              value: 'modifiedDate',
              align: 'left',
              sortable: true,
              render: {
                type: DateColumnComponent,
                props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
                rendervalue: (value) => {
                  return value || '---'
                }
              }
            },
            {
              text: '',
              value: '',
              fixed: true,
              sortable: false,
              cellClass: 'pa-1 is-inline-flex',
              action: true
            }
          ]
        },
        vbtn: {
          create: {
            show: false
          }
        },
        vicon: {
          roundedButtons: true,
          size: 'is-small',
          class: 'table-buttons',
          edit: {
            show: false,
            name: 'pencil',
            type: 'is-primary',
            tooltip: {
              label: this.$t('editAccount'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: false,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteAccount'),
              type: 'is-primary',
              position: 'is-top'
            }
          }
        },
        vbuttons: {
          roundedButtons: true,
          outlinedButtons: true,
          size: 'is-small',
          class: 'table-buttons',
          buttons: []
        },
        title: this.$t('cardTitle'),
        modalTitle: this.$t('cardTitle'),
        editModalTitle: this.$t('cardTitle'),
        headerIcon: 'postage-stamp',
        form: {}
      },
      reload: false
    }
  },
  head() {
    return {
      title: this.$config.appName
    }
  },
  computed: {
    titleStack() {
      return ['Admin', 'Tables']
    },
    getBasePath() {
      return this.reload
        ? ''
        : this.filters !== ''
        ? `/Publication?filters=${this.filters}`
        : `/Publication`
    }
  },
  methods: {
    deletePublication(publication) {
      this.$refs.cdialog.confirm({
        message: this.$t('confirmMssg'),
        type: 'is-danger',
        cancelText: this.$t('cancelButton'),
        confirmText: this.$t('deleteButton'),
        onCancel: () => {
          console.log('Hola Mundo')
        },
        onConfirm: () => {
          this.$axios
            .delete(
              `contentchannel/${publication.contentChannelId}/Publication/${publication.id}`
            )
            .then((response) => {
              this.$buefy.toast.open({
                message: this.$t('deleteSuccess'),
                type: 'is-success'
              })
              this.reload = true
              setTimeout(() => {
                this.reload = false
              }, 100)
            })
            .catch((error) => {
              this.$buefy.toast.open({
                message: error.message,
                type: 'is-danger'
              })
            })
          // this.contentChannel.categories.splice(index, 1)
          this.saveChanges = true
        }
      })
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Publications",
    "tittleLabel": "Tittle",
    "descriptionLabel": "Description",
    "likesLabel": "Likes",
    "dislikesLabel": "Dislikes",
    "visitsLabel": "Visits",
    "areViewingLabel": "Are Viewing",
    "presentationImageLabel": "Imagen",
    "mediaLabel": "Media",
    "propertiesLabel": "Properties"
  },
  "es": {
    "cardTitle": "Publicaciones",
    "tittleLabel": "Título",
    "descriptionLabel": "Descripción",
    "likesLabel": "Likes",
    "dislikesLabel": "No le Gusta",
    "visitsLabel": "Visitas",
    "areViewingLabel": "Están Viendo",
    "presentationImageLabel": "Póster",
    "mediaLabel": "Media",
    "propertiesLabel": "Propiedades"
  }
}
</i18n>
