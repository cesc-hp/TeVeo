import {
  TextComponent,
  TextAreaComponent,
  NumberComponent,
  UnitSelectorNumberComponent,
  // UserAvatar,
  CheckboxPicker,
  UrlComponent,
  TYPE_TEXT,
  TYPE_EMAIL,
  TYPE_NUMBER,
  TYPE_FULLDATETIME,
  DateColumnComponent,
  BoolToTextColumnComponent,
  LargeTextColumnComponent,
  ImageColumnComponent,
  MultipleButtonsColumnComponent
} from 'premium-tesh-ui-lib'
import SocialMediaField from '@/components/SocialMediaField.vue'
import DynamicField from '~/components/Inputs/DynamicField.vue'
import AdvancedCropper from '~/components/Inputs/AdvancedCropper.vue'

export default {
  data() {
    return {
      HeadersCChannel: [
        {
          text: this.$t('logoLabel'),
          value: 'logoPath',
          align: 'left',
          sortable: false,
          render: {
            type: ImageColumnComponent,
            props: { basePath: this.$store.state.APP_BASE_URL }
          }
        },
        {
          text: this.$t('nameLabel'),
          value: 'name',
          align: 'left',
          sortable: true
        },
        {
          text: this.$t('descriptionLabel'),
          value: 'description',
          align: 'left',
          sortable: false,
          render: {
            type: LargeTextColumnComponent,
            props: {
              showDisplayButton: true,
              showCopyButton: false,
              content: this.$t('descriptionLabel'),
              locale: this.$i18n.locale,
              textLenght: 30,
              tooltipPosition: 'is-top'
            },
            rendervalue: (val) => {
              const tmp = document.createElement('DIV')
              tmp.innerHTML = val
              return tmp.textContent || tmp.innerText || ''
            }
          }
        },
        // {
        //   text: this.$t('ownerIdLabel'),
        //   value: 'ownerId',
        //   align: 'left',
        //   sortable: true
        // },
        {
          text: this.$t('subcribersLabel'),
          value: 'subcribersCount',
          align: 'left',
          sortable: true
        },
        {
          text: this.$t('allow', {
            key: 'Likes'
          }),
          value: 'allowVisualizeLikes',
          align: 'left',
          sortable: true,
          render: {
            type: BoolToTextColumnComponent,
            props: {
              trueText: this.$t('trueText'),
              falseText: this.$t('falseText')
            }
          }
        },
        {
          text: this.$t('allow', {
            key: this.$tc('comment', 3)
          }),
          value: 'allowVisualizeComments',
          align: 'left',
          sortable: true,
          render: {
            type: BoolToTextColumnComponent,
            props: {
              trueText: this.$t('trueText'),
              falseText: this.$t('falseText')
            }
          }
        },
        {
          text: this.$t('allow', {
            key: this.$tc('notification', 2)
          }),
          value: 'allowVisualizeSubscribeNotifications',
          align: 'left',
          sortable: true,
          render: {
            type: BoolToTextColumnComponent,
            props: {
              trueText: this.$t('trueText'),
              falseText: this.$t('falseText')
            }
          }
        },
        {
          text: this.$t('allow', {
            key: this.$t('subcribersLabel')
          }),
          value: 'allowVisualizeSubscribe',
          align: 'left',
          sortable: true,
          render: {
            type: BoolToTextColumnComponent,
            props: {
              trueText: this.$t('trueText'),
              falseText: this.$t('falseText')
            }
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
          text: this.$t('configuration'),
          value: '',
          custom: true,
          align: 'left',
          render: {
            type: MultipleButtonsColumnComponent,
            props: {
              buttons: [
                {
                  icon: 'account-key-outline',
                  type: 'is-white',
                  tooltip: {
                    label: this.$tc('permission', 2),
                    type: 'is-white',
                    position: 'is-top'
                  }
                },
                {
                  icon: 'cog',
                  type: 'is-white',
                  tooltip: {
                    label: this.$t('configuration'),
                    type: 'is-white',
                    position: 'is-top'
                  }
                }
              ]
            },
            events: {
              button0Clicked: (record) => {
                this.showEditConfig(record, false)
              },
              button1Clicked: (record) => {
                this.showEditConfig(record, true)
              }
            }
          },
          sortable: false
        },
        {
          text: '',
          value: '',
          fixed: true,
          sortable: false,
          cellClass: `${!this.isReadonly && 'span-flex'}`,
          action: true
        }
      ],
      Form: {
        id: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        logoPath: {
          type: AdvancedCropper,
          default: '',
          'field-wrapper': {
            class: 'is-12'
          },
          'field-input': {
            // label: this.$t('logoLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('logoLabel').toLowerCase()
            }),
            isRequired: false,
            expanded: true,
            stencilComponent: 'circle-stencil',
            aspectRatio: 16 / 9,
            uploadWithUppy: true
          },
          events: {
            'image-uploaded': (f) => {
              this.Form.logoPath.value = f.displayPath
                ? f.displayPath.replace(
                    '/files/',
                    this.$store.state.APP_IMAGE_URL
                  ) + '.webp'
                : ''
            }
          }
        },
        presentationImagePath: {
          type: AdvancedCropper,
          default: '',
          'field-wrapper': {
            class: 'is-12'
          },
          'field-input': {
            // label: this.$t('imageLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$tc('imageLabel', 1).toLowerCase()
            }),
            // isUserAvatar: false,
            // rounded: false,
            isRequired: false,
            expanded: true,
            aspectRatio: 37 / 6,
            imageRestriction: 'none',
            uploadWithUppy: true
          },
          events: {
            'image-uploaded': (f) => {
              this.Form.presentationImagePath.value = f.displayPath
                ? f.displayPath.replace(
                    '/files/',
                    this.$store.state.APP_IMAGE_URL
                  ) + '.webp'
                : ''
            }
          }
        },
        name: {
          type: TextComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('nameLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('nameLabel').toLowerCase()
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
        ownerId: {
          // type: EmailComponent,
          type: TextComponent,
          default: (this.$auth.user && this.$auth.user.userName) || '',
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {
            label: this.$t('ownerIdLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('ownerIdLabel').toLowerCase()
            }),
            isRequired: false
          }
        },
        ownerName: {
          type: TextComponent,
          default: (this.$auth.user && this.$auth.user.userName) || '',
          'field-wrapper': { class: 'is-12', style: 'display: none' },
          'field-input': {
            label: this.$t('ownerIdLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('ownerIdLabel').toLowerCase()
            }),
            isRequired: false
          }
        }
      },
      FilterFormCChannel: {
        ContentChannelFilter: {
          title: this.$tc('cardTitle'),
          icon: 'movie',
          fields: {
            Name: {
              fieldType: TYPE_TEXT,
              label: this.$t('nameLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('nameLabel').toLowerCase()
              }),
              activeOperator: '=='
            },
            Description: {
              fieldType: TYPE_TEXT,
              label: this.$t('descriptionLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('descriptionLabel').toLowerCase()
              }),
              activeOperator: '=='
            },
            OwnerId: {
              fieldType: TYPE_EMAIL,
              label: this.$t('ownerIdLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('ownerIdLabel').toLowerCase()
              }),
              activeOperator: '=='
            },
            Ranking: {
              fieldType: TYPE_NUMBER,
              label: this.$t('rankingLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('rankingLabel').toLowerCase()
              }),
              activeOperator: '=='
            },
            ChannelExclusiveBandwidth: {
              fieldType: TYPE_NUMBER,
              label: this.$t('channelExclusiveBandwidthLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('channelExclusiveBandwidthLabel').toLowerCase()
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
          fields: {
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
      SocialMediasForm: {
        contentChannelSocialMedias: {
          type: DynamicField,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: '',
            parameters: [
              {
                socialMedia: {
                  type: SocialMediaField,
                  default: '',
                  'field-wrapper': { class: 'is-2' },
                  'field-input': {
                    name: 'Facebook',
                    mdiIcon: 'facebook'
                  }
                },
                socialMediaAccount: {
                  type: UrlComponent,
                  default: '',
                  'field-wrapper': { class: 'is-10' },
                  'field-input': {
                    // label: this.$tc('account'),
                    placeholder: this.$t('placeholder', {
                      key: this.$tc('account').toLowerCase()
                    }),
                    horizontal: false,
                    isRequired: false
                  }
                }
              },
              {
                socialMedia: {
                  type: SocialMediaField,
                  default: '',
                  'field-wrapper': { class: 'is-2' },
                  'field-input': {
                    name: 'Twitter',
                    mdiIcon: 'twitter'
                  }
                },
                socialMediaAccount: {
                  type: UrlComponent,
                  default: '',
                  'field-wrapper': { class: 'is-10' },
                  'field-input': {
                    // label: this.$tc('account'),
                    placeholder: this.$t('placeholder', {
                      key: this.$tc('account').toLowerCase()
                    }),
                    horizontal: false,
                    isRequired: false
                  }
                }
              },
              {
                socialMedia: {
                  type: SocialMediaField,
                  default: '',
                  'field-wrapper': { class: 'is-2' },
                  'field-input': {
                    name: 'Instagram',
                    mdiIcon: 'instagram'
                  }
                },
                socialMediaAccount: {
                  type: UrlComponent,
                  default: '',
                  'field-wrapper': { class: 'is-10' },
                  'field-input': {
                    // label: this.$tc('account'),
                    placeholder: this.$t('placeholder', {
                      key: this.$tc('account').toLowerCase()
                    }),
                    horizontal: false,
                    isRequired: false
                  }
                }
              },
              {
                socialMedia: {
                  type: SocialMediaField,
                  default: '',
                  'field-wrapper': { class: 'is-2' },
                  'field-input': {
                    name: 'Otras'
                  }
                },
                socialMediaAccount: {
                  type: UrlComponent,
                  default: '',
                  'field-wrapper': { class: 'is-10' },
                  'field-input': {
                    // label: this.$tc('account'),
                    placeholder: this.$t('placeholder', {
                      key: this.$tc('account').toLowerCase()
                    }),
                    horizontal: false,
                    isRequired: false
                  }
                }
              }
            ]
          },
          save(newVal) {
            const v = {}
            for (const index in newVal) {
              v[index] = {}
              Object.keys(newVal[index]).forEach((field) => {
                if (field !== 'duplicated') {
                  v[index][field] = newVal[index][field].save
                    ? newVal[index][field].save(newVal[index][field].value)
                    : newVal[index][field].value
                }
              })
            }

            return JSON.stringify(v)
          },
          render: (v) => {
            if (v) {
              try {
                const json = JSON.parse(v)
                return json
              } catch (error) {
                return null
              }
            }
          },
          value: null
        }
      },
      //   For super admin edit Bandwith and Ranking
      SystemConfigForm: {
        ranking: {
          type: NumberComponent,
          default: 0,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('rankingLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('rankingLabel').toLowerCase()
            })
          }
        },
        channelExclusiveBandwidth: {
          type: UnitSelectorNumberComponent,
          default: null,
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('channelExclusiveBandwidthLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('channelExclusiveBandwidthLabel').toLowerCase()
            }),
            expanded: true,
            controls: false,
            units: ['KB', 'MB', 'GB'],
            baseUnit: 'B',
            converter: 'digital',
            unit: 'KB',
            min: 0
          }
        }
      },
      contentChannelConfig: {
        type: CheckboxPicker,
        default: [
          'allowVisualizeLikes',
          'allowVisualizeComments',
          'allowVisualizeSubscribe',
          'allowVisualizeSubscribeNotifications'
        ],
        'field-wrapper': {
          class: 'is-12 group-is-block'
        },
        'field-input': {
          label: this.$tc('permission', 2),
          horizontal: false,
          options: {
            allowVisualizeComments: this.$t('allow', {
              key: this.$tc('comment', 2).toLowerCase()
            }),
            allowVisualizeLikes: this.$t('allow', { key: 'likes' }),
            allowVisualizeSubscribe: this.$t('allow', {
              key: this.$tc('subscribe', 2)
            }),
            allowVisualizeSubscribeNotifications: this.$t('allow', {
              key: this.$tc('subscribeNotify', 2)
            })
          }
        },
        save: (v) => {
          return {
            allowVisualizeLikes: v.length && v.includes('allowVisualizeLikes'),
            allowVisualizeComments:
              v.length && v.includes('allowVisualizeComments'),
            allowVisualizeSubscribe:
              v.length && v.includes('allowVisualizeSubscribe'),
            allowVisualizeSubscribeNotifications:
              v.length && v.includes('allowVisualizeSubscribeNotifications')
          }
        }
      }
    }
  },
  computed: {
    cchannelCategoryUrl() {
      return this.reloadCategory
        ? ''
        : `/contentchannel/${
            this.contentChannel ? this.contentChannel.id : ''
          }/ContentChannelCategory`
    }
  },
  methods: {
    goToCChannel(id) {
      this.$router.push('/contentChannel/' + id)
    }
  }
}
