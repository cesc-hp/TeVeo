<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="media"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="mediaDefs"
      >
        <template #right-extra-header-content>
          <b-tooltip type="is-primary" :label="$t('filter')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="mediaDefs.vbuttons.roundedButtons"
              :outlined="mediaDefs.vbuttons.outlinedButtons"
              icon-left="filter"
              type="is-primary is-light"
              @click="showFilterForm"
            />
          </b-tooltip>
        </template>
        <template #extra-row-buttons="record">
          <b-tooltip type="is-white" :label="$t('details')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="true"
              :outlined="false"
              icon-left="monitor"
              type="is-white"
              @click="showOfuscatedCols(record.record)"
            />
          </b-tooltip>
        </template>
      </server-table-component>
    </section>
  </div>
</template>

<script>
import {
  TYPE_NUMBER,
  TYPE_DURATION,
  TYPE_TEXT,
  TYPE_SELECTION,
  FileSizeColumnComponent,
  MediaVisualizerColumnComponent,
  ObfuscateDetailComponent,
  GenericFiltersMixin
} from 'premium-tesh-ui-lib'
import multimediaMixin from '@/mixins/multimediaMixin'

export default {
  name: 'Media',
  mixins: [multimediaMixin, GenericFiltersMixin],
  middleware: 'guest',
  data() {
    return {
      mediaDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$t('visualize'),
              value: 'displayPath',
              align: 'left',
              sortable: false,
              custom: true,
              render: {
                type: MediaVisualizerColumnComponent,
                props: {
                  showDisplayButton: true,
                  fallbackMimeType: 'audio/ogg',
                  locale: this.$i18n.locale,
                  basePath: this.$store.state.APP_BASE_URL
                },
                rendervalue: (v) => {
                  return v
                    ? {
                        title: v.name,
                        media: v.displayPath,
                        preview: v.thumbnail || undefined
                      }
                    : ''
                }
              }
            },
            {
              text: this.$t('nameLabel'),
              value: 'name',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('extension'),
              value: 'extension',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('fileSize'),
              value: 'size',
              align: 'left',
              sortable: true,
              render: {
                type: FileSizeColumnComponent
              }
            }
          ]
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
              label: this.$t('edit', { element: null }),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('delete', { element: null }),
              type: 'is-danger',
              position: 'is-top'
            }
          }
        },
        vbtn: {
          create: {
            show: false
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
        headerIcon: 'pump',
        form: {}
      },
      filterForm: {
        PropertiesFilter: {
          title: this.$t('propertiesLabel'),
          icon: 'newspaper-variant-outline',
          fields: {
            Extension: {
              fieldType: TYPE_TEXT,
              label: this.$t('extensionLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('extensionLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            Duration: {
              fieldType: TYPE_DURATION,
              label: this.$t('durationLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('durationLabel').toLowerCase()
              }),
              activeOperator: '=='
            },
            Resolution: {
              fieldType: TYPE_TEXT,
              label: this.$t('resolutionLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('resolutionLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            Path: {
              fieldType: TYPE_TEXT,
              label: this.$t('pathLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('pathLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            Type: {
              fieldType: TYPE_SELECTION,
              label: this.$t('typeLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('typeLabel').toLowerCase()
              }),
              optionItems: [
                { id: 0, name: 'Audio' },
                { id: 1, name: 'Video' },
                { id: 2, name: this.$tc('imageLabel') }
              ],
              optionName: 'name',
              optionId: 'id'
            },
            Size: {
              fieldType: TYPE_NUMBER,
              label: this.$t('sizeLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('sizeLabel').toLowerCase()
              })
            }
          }
        }
      },
      filters: '',
      filtersConstants: {
        Title: 'title',
        Description: 'description',
        Duration: 'duration',
        Resolution: 'resolution',
        Path: 'path',
        Type: 'type',
        Subtitles: 'subtitles',
        CreatedDate: 'createdDate',
        ModifiedDate: 'modifiedDate',
        Extension: 'extension',
        LocalPath: 'localPath',
        DisplayPath: 'displayPath',
        Category: 'category',
        Size: 'size',
        Thumbnail: 'thumbnail'
      }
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
      return this.filters !== ''
        ? `/MediaInfo?filters=${this.filters}`
        : `/MediaInfo`
    }
  },
  created() {
    this.mediaDefs.vtable.headers = [
      ...this.mediaDefs.vtable.headers,
      ...this.HeadersMedia.slice(2)
    ]
    // this.filterForm = Object.assign(Object.assign({}, this.filterForm))
  },
  methods: {
    resetForm() {
      this.filters = ''
    },
    showOfuscatedCols(row) {
      this.$buefy.modal.open({
        parent: this,
        component: ObfuscateDetailComponent,
        props: {
          locale: this.$i18n.locale,
          title: row.name,
          originalDataDefs: {
            title: this.$t('details'),
            headerIcon: 'text-box-outline',
            headers:
              row.mediaType === 0
                ? this.AudioAndVideoHeaders
                : row.mediaType === 1
                ? this.ImageAndVideoHeaders.concat(
                    this.AudioAndVideoHeaders.slice(-1)
                  )
                : this.ImageAndVideoHeaders,
            records: [row]
          }
        },
        hasModalCard: true,
        destroyOnHide: true,
        trapFocus: true
      })
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Multimedia",
    "placeholderSelect": "Select a {key}...",
    "editAudio": "Edit Media",
    "deleteAudio": "Delete Media",
    "userLabel": "User",
    "fileLabel": "file",
    "fileSize": "File Size",
    "pixelFormat": "Pixel Format",
    "details": "Details",
    "audioBitrate": "Audio Bitrate",
    "audioChannels": "Audio Channels",
    "audioCodec": "Audio Codec",
    "audioLanguage": "Audio Language",
    "audioSampleRate": "Audio Sample Rate",
    "bitrate": "Bitrate"
  },
  "es": {
    "cardTitle": "Multimedia",
    "placeholderSelect": "Seleccione una {key}...",
    "editAudio": "Editar Medias",
    "deleteAudio": "Eliminar Medias",
    "userLabel": "Usuario",
    "fileLabel": "Archivo",
    "fileSize": "Tamaño del Archivo",
    "pixelFormat": "Formato de Píxeles",
    "details": "Detalles",
    "audioBitrate": "Tasa de Bits de Audio",
    "audioChannels": "Canales de Audio",
    "audioCodec": "Codec de Audio",
    "audioLanguage": "Lenguaje de Audio",
    "audioSampleRate": "Frecuencia de Muestreo de Audio",
    "bitrate": "Tasa de Bits"
  }
}
</i18n>
