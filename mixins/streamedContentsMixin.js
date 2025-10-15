import {
  SwitchComponent,
  TextComponent,
  NumberComponent,
  AutocompleteInput
} from 'premium-tesh-ui-lib'
// import AutocompleteInput from '~/components/Inputs/AutocompleteInput.vue'

export default {
  data() {
    return {
      rtmpAccountsForm: {
        id: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        contentChannelId: {
          type: null,
          default: this.contentChannelId,
          'field-wrapper': { style: 'display: none' }
        },
        socialMediaName: {
          type: TextComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('socialMediaNameLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$tc('account').toLowerCase()
            })
          }
        },
        destinationApplicationName: {
          type: TextComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('destinationAppLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('destinationAppLabel').toLowerCase()
            })
          }
        },
        destinationHost: {
          type: TextComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('hostLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('hostLabel').toLowerCase()
            })
          }
        },
        destinationPort: {
          type: NumberComponent,
          default: 0,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: true,
            label: this.$t('portLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('portLabel').toLowerCase()
            })
          }
        },
        destinationStreamName: {
          type: TextComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('destinationStreamLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('destinationStreamLabel').toLowerCase()
            })
          }
        },
        useSSL: {
          type: SwitchComponent,
          default: true,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: false,
            label: this.$t('useSSLLabel'),
            trueObject: {
              value: true,
              label: '',
              tooltip: this.$t('useSSLLabel')
            },
            falseObject: {
              value: false,
              tooltip: this.$t('useSSLLabel')
            }
          },
          save: (v) => {
            if (v === true) {
              return true
            } else {
              return false
            }
          }
        },
        socialMediaRanking: {
          type: NumberComponent,
          default: 0,
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {
            label: this.$t('rankingLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('rankingLabel').toLowerCase()
            })
          }
        }
      },
      streamTargetsForm: {
        id: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        contentChannelId: {
          type: null,
          default: this.contentChannelId,
          'field-wrapper': { style: 'display: none' }
        },
        streamTargetName: {
          type: TextComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('nameLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('nameLabel').toLowerCase()
            })
          }
        },
        videoStreamId: {
          type: AutocompleteInput,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$tc('videoStreamLabel', 1),
            placeholder: this.$t('placeholder', {
              key: this.$tc('videoStreamLabel', 1).toLowerCase()
            }),
            optionId: 'mediaId',
            optionName: 'mediaTitle',
            allowAdd: false,
            openOnFocus: true,
            dataUrl: `contentChannel/${this.contentChannelId}/ContentChannelMedia?Filters=mediaType==1,streamType==0,WithIncomingStream`
          },
          save: (v) => {
            return v ? v.mediaId : v
          }
        },
        videoStreamTitle: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          },
          render: (v) => {
            if (v)
              this.streamTargetsForm.videoStreamId.value = {
                mediaId: this.streamTargetsForm.videoStreamId.value,
                mediaTitle: v
              }
          }
        },
        socialMediaAccountRtmpId: {
          type: AutocompleteInput,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: true,
            label: this.$tc('rtmpAccount'),
            expanded: true,
            placeholder: this.$t('placeholderSelect', {
              key: this.$tc('rtmpAccount').toLowerCase()
            }),
            optionId: 'id',
            optionName: 'socialMediaName',
            dataUrl: `contentChannel/${this.contentChannelId}/SocialMediaAccountForRtmp`,
            allowAdd: false,
            openOnFocus: true
          },
          save: (v) => {
            return v ? v.id : v
          }
        },
        socialMediaName: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          },
          render: (v) => {
            if (v)
              this.streamTargetsForm.socialMediaAccountRtmpId.value = {
                id: this.streamTargetsForm.socialMediaAccountRtmpId.value,
                socialMediaName: v
              }
          }
        },
        enabled: {
          type: SwitchComponent,
          default: '',
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {
            isRequired: false,
            label: this.$t('enabledLabel'),
            trueObject: {
              value: true,
              label: '',
              tooltip: this.$t('enabledLabel')
            },
            falseObject: {
              value: false,
              tooltip: this.$t('disabledLabel')
            }
          },
          save: (v) => {
            if (v === true) {
              return true
            } else {
              return false
            }
          }
        }
      },
      incomingStreamAssociationForm: {
        videoStreamId: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        incomingStreamId: {
          type: AutocompleteInput,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: true,
            label: this.$tc('incomingStreamLabel'),
            expanded: true,
            placeholder: this.$t('placeholderSelect', {
              key: this.$tc('incomingStreamLabel').toLowerCase()
            }),
            optionId: 'id',
            optionName: 'name',
            dataUrl: `IncomingStream`,
            allowAdd: false,
            openOnFocus: true
          },
          save: (v) => {
            return v ? v.id : v
          }
        }
      }
    }
  },
  methods: {}
}
