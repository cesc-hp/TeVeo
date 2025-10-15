import {
  DateColumnComponent,
  TextComponent,
  FullDateTimePickerComponent,
  SelectComponent
} from 'premium-tesh-ui-lib'
import dayjs from 'dayjs'
const duration = require('dayjs/plugin/duration')
dayjs.extend(duration)

export default {
  data() {
    return {
      HeadersMedia: [
        {
          text: this.$t('titleLabel'),
          value: 'mediaTitle',
          align: 'left',
          sortable: true
        },
        {
          text: this.$t('typeStreamLabel'),
          value: 'streamType',
          align: 'left',
          sortable: true,
          rendervalue: (value) => {
            return value === 1 ? this.$t('stored') : this.$t('streamed')
          }
        },
        {
          text: this.$t('typeMediaLabel'),
          value: 'mediaType',
          align: 'left',
          sortable: true,
          rendervalue: (value) => {
            return value === 1
              ? this.$tc('video', 1)
              : value === 0
              ? this.$tc('audio', 1)
              : this.$tc('imageLabel', 1)
          }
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
        {
          text: this.$t('modifiedBy'),
          value: 'modifiedBy',
          align: 'left',
          sortable: true,
          custom: true,
          rendervalue: (value) => {
            return value || '---'
          }
        },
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
      ],
      AudioAndVideoHeaders: [
        {
          text: this.$t('audioBitrate'),
          value: 'audioBitrate',
          align: 'left',
          sortable: true
        },
        {
          text: this.$t('audioChannels'),
          value: 'audioChannels',
          align: 'left',
          sortable: true
        },
        {
          text: this.$t('audioCodec'),
          value: 'audioCodec',
          align: 'left',
          sortable: true
        },
        {
          text: this.$t('audioLanguage'),
          value: 'audioLanguage',
          align: 'left',
          sortable: true,
          rendervalue: (value) => {
            return value || '---'
          }
        },
        {
          text: this.$t('audioSampleRate'),
          value: 'audioSampleRate',
          align: 'left',
          sortable: true
        },
        {
          text: this.$t('bitrate'),
          value: 'bitrate',
          align: 'left',
          sortable: true
        },
        {
          text: this.$t('durationLabel'),
          value: 'duration',
          align: 'left',
          sortable: true,
          custom: true,
          rendervalue: (value) => {
            const time = dayjs.duration(value)
            return time.format('HH:mm:ss')
          }
        }
      ],
      ImageAndVideoHeaders: [
        {
          text: 'Codec',
          value: 'codec',
          align: 'left',
          sortable: true
        },
        {
          text: this.$t('pixelFormat'),
          value: 'pixelFormat',
          align: 'left',
          sortable: true
        },
        {
          text: this.$t('aspectRatio'),
          value: 'ratio',
          align: 'left',
          sortable: true
        },
        {
          text: this.$t('resolutionLabel'),
          value: 'resolution',
          align: 'left',
          sortable: true,
          rendervalue: (value) => {
            return value || '---'
          }
        }
      ],
      FilterFormMedia: {
        MediaFilter: {
          title: this.$t('propertiesLabel'),
          icon: 'television-classic',
          form: {
            MediaTitle: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('titleLabel'),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            MediaType: {
              type: SelectComponent,
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('typeMediaLabel'),
                expanded: true,
                placeholder: this.$t('placeholderSelect', {
                  key: this.$t('typeMediaLabel').toLowerCase()
                }),
                optionId: 'id',
                optionName: 'typeName',
                optionItems: [
                  {
                    id: 0,
                    typeName: this.$tc('audio', 1)
                  },
                  {
                    id: 1,
                    typeName: this.$tc('video', 1)
                  }
                ],
                showClearIcon: true
              }
            },
            StreamType: {
              type: SelectComponent,
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('typeStreamLabel'),
                expanded: true,
                placeholder: this.$t('placeholderSelect', {
                  key: this.$t('typeStreamLabel').toLowerCase()
                }),
                optionId: 'id',
                optionName: 'typeName',
                optionItems: [
                  {
                    id: 'Streamed',
                    typeName: this.$t('streamed')
                  },
                  {
                    id: 'Stored',
                    typeName: this.$t('stored')
                  }
                ],
                showClearIcon: true
              }
            }
          }
        },
        DatesFilter: {
          title: this.$tc('date', 2),
          icon: 'calendar',
          form: {
            CreatedDate: {
              type: FullDateTimePickerComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('createDateTime'),
                showClearIcon: true,
                locale: this.$i18n.locale,
                position: 'is-top-left',
                activeOperator: 'date'
              },
              activeOperator: 'date',
              value: null,
              events: {
                operatorUpdated: (value) => {
                  this.filterForm.DatesFilter.form.CreatedDate.activeOperator =
                    value
                  this.filterForm.DatesFilter.form.CreatedDate[
                    'field-input'
                  ].activeOperator = value
                }
              }
            },
            ModifiedDate: {
              type: FullDateTimePickerComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('modifyDateTime'),
                showClearIcon: true,
                locale: this.$i18n.locale,
                position: 'is-top-left',
                activeOperator: 'date'
              },
              activeOperator: 'date',
              value: null,
              events: {
                operatorUpdated: (value) => {
                  this.filterForm.DatesFilter.form.ModifiedDate.activeOperator =
                    value
                  this.filterForm.DatesFilter.form.ModifiedDate[
                    'field-input'
                  ].activeOperator = value
                }
              }
            }
          }
        }
      }
    }
  }
}
