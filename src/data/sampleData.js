export const IS_DEV = !import.meta.env.VITE_VIVERSE_APP_ID;

export const SAMPLE_AVATARS_LIST = IS_DEV
  ? [
      {
        id: 183519,
        headIconUrl:
          "https://avatar.viverse.com/api/meetingareaselector/v2/newgenavatar/avatars/00b0c91a6d9fb7131d869e6591c7ebaa5331ee81c7d7280e445d8534c458294d4aba/files?filetype=headicon",
        vrmUrl:
          "https://avatar.viverse.com/api/meetingareaselector/v2/newgenavatar/avatars/00b0c91a6d9fb7131d869e6591c7ebaa5331ee81c7d7280e445d8534c458294d4aba/files?filetype=model&lod=original",
      },
    ]
  : [
      {
        headIconUrl:
          "https://avatar.viverse.com/api/meetingareaselector/v2/newgenavatar/avatars/00b0c91a6d9fb7131d869e6591c7ebaa5331ee81c7d7280e445d8534c458294d4aba/files?filetype=headicon",
        id: 183519,
        vrmUrl:
          "https://avatar.viverse.com/api/meetingareaselector/v2/newgenavatar/avatars/00b0c91a6d9fb7131d869e6591c7ebaa5331ee81c7d7280e445d8534c458294d4aba/files?filetype=model&lod=original",
      },
    ];
