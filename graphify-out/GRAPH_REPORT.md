# Graph Report - umami-demo  (2026-11-29)

## Corpus Check
- 1631 files · ~764,726 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 6360 nodes · 20468 edges · 247 communities (181 shown, 37 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 240 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `093eae83`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- operation.ts
- json
- send/route.ts
- useMessages
- RequestOptions
- prisma/index.ts
- useLoginQuery
- useApi
- useMobile
- api/websites/route.ts
- boards.ts
- runQuery
- MetricLabel.tsx
- [websiteId]/analytics-schema.ts
- mcp-os-webgl.js
- _
- notFound
- lib/types.ts
- .copy
- lib/constants.ts
- canUpdateWebsite
- PRISMA
- src/client.ts
- package.json
- dependencies
- api/fixtures.ts
- useDateParameters
- svg/index.ts
- lib/dates.ts
- document.ts
- scripts
- seed/setup.ts
- coverage/recorder.ts
- prisma.ts
- render.tsx
- W
- lib/auth.test.ts
- biome.json
- U
- db.ts
- getBreakdown.ts
- q
- badRequest
- mcp/package.json
- funnels/Funnel.tsx
- ks
- 2fa/verify/route.ts
- Panel.tsx
- entities.ts
- ReactQueryOptions
- mcp/src/index.ts
- seed/index.ts
- SharePage.tsx
- clickhouse.ts
- getRealtimeActivity.ts
- UpdateNotice.tsx
- defineTool
- LogoutPage.tsx
- proxy.ts
- app.ts
- devDependencies
- helpers.ts
- Heatmap.tsx
- generators/sessions.ts
- BoardViewHeader.tsx
- compilerOptions
- UmamiClient
- it
- tn
- generate-api-client.ts
- .z
- .normalize
- useBoard
- source-analysis.ts
- record/route.ts
- api-client/package.json
- V
- fetch.ts
- PropertyFilterRecord.tsx
- ar
- app/layout.tsx
- store/websites.ts
- useDateParameters.test.ts
- useLocale
- lib/analytics-schema.ts
- zt
- lib/auth.ts
- check-missing-messages.js
- generators/events.ts
- prisma/user.ts
- mcp/route.ts
- BoardEditColumn.tsx
- [sessionId]/route.test.ts
- getPerformance.ts
- tracker/index.ts
- Contributing to Umami
- tools/index.ts
- download-country-names.js
- getEventDataArraySeries.ts
- declaration.d.ts
- next.config.ts
- compilerOptions
- compilerOptions
- BoardProvider.tsx
- BoardEditBody.tsx
- getFunnel.ts
- compilerOptions
- tool.ts
- event-properties.ts
- ApiClient
- Migrating from the hand-written `@umami/api-client`
- le
- subscription.ts
- SharePage.test.tsx
- getPageviewExpandedMetrics.ts
- UmamiRedisClient
- app.json
- EVENT_TYPE
- LoginTwoFactorPage.tsx
- download-language-names.js
- getRevenueChart.ts
- index.d.ts
- en
- compilerOptions
- cache.ts
- saas.ts
- seed/utils.ts
- field-descriptions.ts
- TwoFactorSetupModal.tsx
- [userId]/2fa/contract.generated.ts
- telemetry.js
- .update
- [boardId]/contract.generated.ts
- getEventDataDateSeries.ts
- check-db.js
- test-api.ts
- getAttribution.ts
- compilerOptions
- getSessionDataNumericSeries.ts
- api-url.ts
- LoginPage.tsx
- TeamProvider.tsx
- WebsiteSettingsPage.tsx
- params.ts
- fields/route.test.ts
- @umami/mcp
- react.ts
- lib/utils.ts
- getWebsiteEventStats.ts
- getWebsiteStats.ts
- api/tsconfig.json
- activity/route.test.ts
- TestConsolePage
- OpenAPI contracts
- useWebsiteListChartsQuery.ts
- two-factor.spec.ts
- Report API migration
- build-geo.js
- bump-components.js
- seed-data.ts
- status/route.ts
- Dependabot remediation — 2026-09-11
- How to deploy umami on podman
- msw/server.ts
- [linkId]/contract.generated.ts
- [shareId]/contract.generated.ts
- values/route.test.ts
- [teamId]/users/[userId]/contract.generated.ts
- api/users/[userId]/contract.generated.ts
- [annotationId]/contract.generated.ts
- [segmentId]/contract.generated.ts
- api/teams/contract.generated.ts
- segments/contract.generated.ts
- [boardId]/shares/contract.generated.ts
- dashboard/contract.generated.ts
- status/contract.generated.ts
- [pixelId]/contract.generated.ts
- [teamId]/contract.generated.ts
- IntersectionObserver
- [teamId]/users/contract.generated.ts
- api/boards/contract.generated.ts
- api/links/contract.generated.ts
- SSOPage.tsx
- [websiteId]/shares/contract.generated.ts
- react-zen.d.ts
- repository
- start-docker.sh
- 2fa/verify/contract.generated.ts
- admin/teams/contract.generated.ts
- [teamId]/links/contract.generated.ts
- sso/contract.generated.ts
- auth/verify/contract.generated.ts
- heartbeat/contract.generated.ts
- [userId]/websites/contract.generated.ts
- [websiteId]/contract.generated.ts
- [userId]/teams/contract.generated.ts
- event-data/contract.generated.ts
- [eventId]/contract.generated.ts
- event-data-pivot/array-series/contract.generated.ts
- event-data-pivot/contract.generated.ts
- expanded/contract.generated.ts
- UserTwoFactorSettings.tsx
- recorder/contract.generated.ts
- sessions/contract.generated.ts
- session-data/properties/contract.generated.ts
- SettingsLayout.tsx
- activity/contract.generated.ts
- [sessionId]/properties/contract.generated.ts
- engines
- parseRequest
- vercel.json
- install-systemd-user-service
- useNavigation
- [sessionId]/replays/contract.generated.ts
- RealtimePage.tsx
- transfer/contract.generated.ts
- [websiteId]/values/contract.generated.ts
- test/README.md

## God Nodes (most connected - your core abstractions)
1. `useMessages()` - 550 edges
2. `parseRequest()` - 358 edges
3. `json()` - 313 edges
4. `unauthorized()` - 286 edges
5. `_` - 208 edges
6. `RequestOptions` - 195 edges
7. `useApi()` - 193 edges
8. `useNavigation()` - 191 edges
9. `GeneratedUmamiClient` - 169 edges
10. `getQueryFilters()` - 169 edges

## Surprising Connections (you probably didn't know these)
- `handleClick()` --indirect_call--> `dateRange()`  [INFERRED]
  src/components/input/RefreshButton.tsx → tests/api/helpers/dates.ts
- `main()` --calls--> `assertDisposableTarget()`  [EXTRACTED]
  scripts/test-api.ts → tests/api/paths.ts
- `addWebsite()` --calls--> `uuid()`  [EXTRACTED]
  tests/e2e/helpers.ts → src/lib/crypto.ts
- `customCollectEndpoint()` --calls--> `matchesConfiguredPath()`  [EXTRACTED]
  docker/proxy.ts → src/lib/match-configured-path.ts
- `customScriptName()` --calls--> `matchesConfiguredPath()`  [EXTRACTED]
  docker/proxy.ts → src/lib/match-configured-path.ts

## Import Cycles
- 3-file cycle: `src/app/(main)/boards/BoardProvider.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useBoard.ts -> src/app/(main)/boards/BoardProvider.tsx`
- 3-file cycle: `src/app/share/ShareProvider.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useShare.ts -> src/app/share/ShareProvider.tsx`
- 4-file cycle: `src/app/share/ShareProvider.tsx -> src/components/hooks/index.ts -> src/components/hooks/useFilterParameters.ts -> src/components/hooks/context/useShare.ts -> src/app/share/ShareProvider.tsx`
- 4-file cycle: `src/app/share/ShareProvider.tsx -> src/components/hooks/index.ts -> src/components/hooks/useFilters.ts -> src/components/hooks/context/useShare.ts -> src/app/share/ShareProvider.tsx`
- 5-file cycle: `src/app/share/ShareProvider.tsx -> src/components/hooks/index.ts -> src/components/hooks/queries/useWebsiteSegmentsQuery.ts -> src/components/hooks/useFilterParameters.ts -> src/components/hooks/context/useShare.ts -> src/app/share/ShareProvider.tsx`
- 5-file cycle: `src/app/share/ShareProvider.tsx -> src/components/hooks/index.ts -> src/components/hooks/queries/useEventDataQuery.ts -> src/components/hooks/useFilterParameters.ts -> src/components/hooks/context/useShare.ts -> src/app/share/ShareProvider.tsx`
- 5-file cycle: `src/app/(main)/boards/BoardProvider.tsx -> src/app/(main)/boards/boardComponentRegistry.tsx -> src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueChart.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useBoard.ts -> src/app/(main)/boards/BoardProvider.tsx`
- 5-file cycle: `src/app/(main)/boards/BoardProvider.tsx -> src/app/(main)/boards/boardComponentRegistry.tsx -> src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeMetricsBar.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useBoard.ts -> src/app/(main)/boards/BoardProvider.tsx`
- 5-file cycle: `src/app/(main)/boards/BoardProvider.tsx -> src/app/(main)/boards/boardComponentRegistry.tsx -> src/app/(main)/pixels/[pixelId]/PixelMetricsBar.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useBoard.ts -> src/app/(main)/boards/BoardProvider.tsx`
- 5-file cycle: `src/app/share/ShareProvider.tsx -> src/components/hooks/index.ts -> src/components/hooks/queries/useWebsitePageviewsQuery.ts -> src/components/hooks/useFilterParameters.ts -> src/components/hooks/context/useShare.ts -> src/app/share/ShareProvider.tsx`
- 5-file cycle: `src/app/share/ShareProvider.tsx -> src/components/hooks/index.ts -> src/components/hooks/queries/useWebsiteStatsQuery.ts -> src/components/hooks/useFilterParameters.ts -> src/components/hooks/context/useShare.ts -> src/app/share/ShareProvider.tsx`
- 5-file cycle: `src/app/(main)/boards/BoardProvider.tsx -> src/app/(main)/boards/boardComponentRegistry.tsx -> src/app/(main)/links/[linkId]/LinkMetricsBar.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useBoard.ts -> src/app/(main)/boards/BoardProvider.tsx`
- 5-file cycle: `src/app/(main)/boards/BoardProvider.tsx -> src/app/(main)/boards/boardComponentRegistry.tsx -> src/app/(main)/websites/[websiteId]/events/EventsMetricsBar.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useBoard.ts -> src/app/(main)/boards/BoardProvider.tsx`
- 5-file cycle: `src/app/(main)/boards/BoardProvider.tsx -> src/app/(main)/boards/boardComponentRegistry.tsx -> src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeActiveUsers.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useBoard.ts -> src/app/(main)/boards/BoardProvider.tsx`
- 5-file cycle: `src/app/(main)/boards/BoardProvider.tsx -> src/app/(main)/boards/boardComponentRegistry.tsx -> src/app/(main)/websites/[websiteId]/realtime/BoardRealtimeChart.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useBoard.ts -> src/app/(main)/boards/BoardProvider.tsx`
- 5-file cycle: `src/app/(main)/boards/BoardProvider.tsx -> src/app/(main)/boards/boardComponentRegistry.tsx -> src/app/(main)/websites/[websiteId]/(reports)/goals/BoardGoal.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useBoard.ts -> src/app/(main)/boards/BoardProvider.tsx`
- 5-file cycle: `src/app/(main)/boards/BoardProvider.tsx -> src/app/(main)/boards/boardComponentRegistry.tsx -> src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsBar.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useBoard.ts -> src/app/(main)/boards/BoardProvider.tsx`
- 5-file cycle: `src/app/(main)/boards/BoardProvider.tsx -> src/app/(main)/boards/boardComponentRegistry.tsx -> src/app/(main)/websites/[websiteId]/(reports)/revenue/BoardRevenueMetricsTable.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useBoard.ts -> src/app/(main)/boards/BoardProvider.tsx`
- 5-file cycle: `src/app/(main)/boards/BoardProvider.tsx -> src/app/(main)/boards/boardComponentRegistry.tsx -> src/app/(main)/websites/[websiteId]/(reports)/utm/BoardUTM.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useBoard.ts -> src/app/(main)/boards/BoardProvider.tsx`
- 5-file cycle: `src/app/(main)/boards/BoardProvider.tsx -> src/app/(main)/boards/boardComponentRegistry.tsx -> src/app/(main)/websites/[websiteId]/WebsiteChart.tsx -> src/components/hooks/index.ts -> src/components/hooks/context/useBoard.ts -> src/app/(main)/boards/BoardProvider.tsx`

## Communities (247 total, 37 thin omitted)

### Community 0 - "operation.ts"
Cohesion: 0.01
Nodes (147): operation1, operations, operation1, operations, operation1, operations, operation1, operations (+139 more)

### Community 1 - "json"
Cohesion: 0.06
Nodes (123): schema, GET(), schema, GET(), GET(), GET(), GET(), GET() (+115 more)

### Community 2 - "send/route.ts"
Cohesion: 0.06
Nodes (33): POST(), parseRequestMock, redisMock, POST(), dynamic, GET(), headers, POST() (+25 more)

### Community 3 - "useMessages"
Cohesion: 0.03
Nodes (127): AdminSecurityPage(), metadata, AdminTeamsDataTable(), AdminTeamsPage(), AdminTeamsTable(), metadata, UserAddButton(), UserAddForm() (+119 more)

### Community 5 - "prisma/index.ts"
Cohesion: 0.05
Nodes (75): GET(), POST(), DELETE(), GET(), POST(), GET(), POST(), GET() (+67 more)

### Community 6 - "useLoginQuery"
Cohesion: 0.05
Nodes (39): AdminLayout(), metadata, BoardAddButton(), BoardsPage(), metadata, metadata, PixelsDataTable(), PixelsPage() (+31 more)

### Community 7 - "useApi"
Cohesion: 0.08
Nodes (48): BoardShareCreateForm(), LinkShareForm(), TeamWebsitesDataTable(), WebsiteData(), useActiveUsersQuery(), ApiKeyData, useApiKeysQuery(), useBoardSharesQuery() (+40 more)

### Community 8 - "useMobile"
Cohesion: 0.04
Nodes (45): metadata, UsersDataTable(), UsersPage(), UsersTable(), AdminWebsitesDataTable(), AdminWebsitesPage(), metadata, EventDataPivotTable() (+37 more)

### Community 9 - "api/websites/route.ts"
Cohesion: 0.09
Nodes (35): GET(), GET(), GET(), GET(), createWebsiteRequestSchema, listWebsitesQuerySchema, replayConfigInputSchema, updateWebsiteRequestSchema (+27 more)

### Community 10 - "boards.ts"
Cohesion: 0.15
Nodes (19): BoardCloneFormValues, ComponentDefinition, ConfigField, getComponentDefinitions(), BoardFormValues, BoardComponentSelect(), COMPONENT_GROUP_ORDER, BOARD_COMPONENT_COMPATIBILITY_MATRIX (+11 more)

### Community 11 - "runQuery"
Cohesion: 0.04
Nodes (67): DEFAULT_RESET_DATE, HEATMAP_EVENT_TYPE, CLICKHOUSE, runQuery(), ActiveVisitors, EventDataNumericStats, SessionDataValue, WebsiteDateRange (+59 more)

### Community 12 - "MetricLabel.tsx"
Cohesion: 0.05
Nodes (51): Breakdown(), BreakdownProps, BreakdownPage(), FieldsButton(), FieldSelectForm(), metadata, SessionInfo(), WebsiteExpandedView() (+43 more)

### Community 13 - "[websiteId]/analytics-schema.ts"
Cohesion: 0.07
Nodes (37): createWebsiteOperation, listWebsitesOperation, operations, nullableDateTimeSchema, nullableUuidSchema, replayConfigSchema, websiteIdPathSchema, websitePageSchema (+29 more)

### Community 14 - "mcp-os-webgl.js"
Cohesion: 0.05
Nodes (62): buildStrandsPalette(), easePower2InOut(), getOptimizedDPR(), hexToRgb(), hexToRgbArr(), initAcidSquares(), initAntigravity(), initAurora() (+54 more)

### Community 15 - "_"
Cohesion: 0.03
Nodes (54): _, ae(), at, bs(), bt(), ce(), ct(), dt (+46 more)

### Community 16 - "notFound"
Cohesion: 0.11
Nodes (36): POST(), POST(), POST(), DELETE(), GET(), POST(), DELETE(), GET() (+28 more)

### Community 17 - "lib/types.ts"
Cohesion: 0.05
Nodes (52): AuthType, BoardRow, DateParams, EventDataPivotRow, FilterParams, ObjectValues, Operator, PageParams (+44 more)

### Community 18 - ".copy"
Cohesion: 0.05
Nodes (20): cr, Ee(), er, v(), he(), ke, ki(), Lt (+12 more)

### Community 19 - "lib/constants.ts"
Cohesion: 0.06
Nodes (56): RealtimeChartProps, COLLECTION_TYPE, CURRENT_VERSION, DASHBOARD_CONFIG, DATA_TYPES, DATETIME_REGEX, DEFAULT_ANIMATION_DURATION, DEFAULT_DATE_COMPARE (+48 more)

### Community 20 - "canUpdateWebsite"
Cohesion: 0.05
Nodes (62): GET(), schema, DELETE(), GET(), POST(), GET(), POST(), canUpdateWebsiteMock (+54 more)

### Community 21 - "PRISMA"
Cohesion: 0.07
Nodes (60): callPOST(), createSessionMock, defaultClientInfo, fetchWebsiteMock, getClientInfoMock, getSchema(), hasBlockedIpMock, isbotMock (+52 more)

### Community 22 - "src/client.ts"
Cohesion: 0.07
Nodes (44): Input, Output, Params, Captured, defaultCode(), defaultMessage(), isUmamiApiError(), UmamiApiError (+36 more)

### Community 23 - "package.json"
Cohesion: 0.02
Nodes (98): author, cacheDirectories, description, homepage, tsup, @types/node, typescript, @umami/api-client (+90 more)

### Community 24 - "dependencies"
Cohesion: 0.03
Nodes (62): dependencies, bcryptjs, chalk, chart.js, chartjs-adapter-date-fns, @clickhouse/client, colord, date-fns (+54 more)

### Community 25 - "api/fixtures.ts"
Cohesion: 0.12
Nodes (23): point, PURCHASE_REVENUES, test, WorkerFixtures, WorkerTokens, Credentials, login(), EVENT_TYPE (+15 more)

### Community 26 - "useDateParameters"
Cohesion: 0.09
Nodes (43): SessionProperties(), useEventDataPivotQuery(), useEventDataQuery(), EventStatsApiResponse, EventStatsData, useEventStatsQuery(), usePropertyArraySeriesQuery(), usePropertyDateSeriesQuery() (+35 more)

### Community 27 - "svg/index.ts"
Cohesion: 0.03
Nodes (16): EVENT_TYPES, Journey(), JourneyProps, useJourneyQuery(), useEscapeKey(), EventData(), SvgBarChart, SvgFunnel() (+8 more)

### Community 28 - "lib/dates.ts"
Cohesion: 0.07
Nodes (34): DateRange, dateRangeInput, parseDateRange(), parseTimestamp(), timeUnit, timezone, McpToolError, Filters (+26 more)

### Community 29 - "document.ts"
Cohesion: 0.06
Nodes (51): expected, outputFile, projectRoot, verbose, byRoute, execFileAsync, existingGeneratedFiles, formatter (+43 more)

### Community 30 - "scripts"
Cohesion: 0.04
Nodes (54): scripts, build, build:app, build:components, build:db, build:docker, build:geo, build:icons (+46 more)

### Community 31 - "seed/setup.ts"
Cohesion: 0.09
Nodes (34): ADMIN_USER, CACHE_HEADER, buildDataset(), client(), CURRENCY, customEvent(), Dataset, DAYS (+26 more)

### Community 32 - "coverage/recorder.ts"
Cohesion: 0.08
Nodes (38): reporters, ApiRequestOptions, ApiResponse, HttpMethod, allowlist, AllowlistEntry, createMatcher(), getPathname() (+30 more)

### Community 33 - "prisma.ts"
Cohesion: 0.08
Nodes (34): client, DATE_FORMATS, DATE_STRING_FORMATS, EQUALITY_OPERATORS, executeRawQuery(), getCastColumnQuery(), getClient(), getCohortQuery() (+26 more)

### Community 34 - "render.tsx"
Cohesion: 0.10
Nodes (13): mockPush, mockRenderUrl, mockUseNavigation, mockUseWebsiteAnnotationsQuery, mockDateRange, mockValues, mockDateRange, mockValues (+5 more)

### Community 35 - "W"
Cohesion: 0.05
Nodes (15): bi(), Fs(), _i(), on, pn, pt, rr, Se() (+7 more)

### Community 36 - "lib/auth.test.ts"
Cohesion: 0.09
Nodes (30): DELETE(), deleteRequest(), mocks, parseRequestMock, GET(), POST(), mocks, parseRequestMock (+22 more)

### Community 37 - "biome.json"
Cohesion: 0.05
Nodes (42): source, assist, actions, enabled, noImportantStyles, useExhaustiveDependencies, css, formatter (+34 more)

### Community 38 - "U"
Cohesion: 0.05
Nodes (17): ai(), di(), fi(), gi(), hi(), ii(), li(), mi() (+9 more)

### Community 39 - "db.ts"
Cohesion: 0.11
Nodes (20): getDatabaseType(), KAFKA, KAFKA_PRODUCER, POSTGRESQL, connect(), enabled, getClient(), getMaxMessageBytes() (+12 more)

### Community 40 - "getBreakdown.ts"
Cohesion: 0.08
Nodes (33): FILTER_COLUMNS, SESSION_COLUMNS, clickhouseQuery(), parseFields(), parseFieldsByName(), relationalQuery(), clickhouseQuery(), EventExpandedMetricData (+25 more)

### Community 41 - "q"
Cohesion: 0.07
Nodes (11): As(), br, p(), gr, K, kr, nr, q (+3 more)

### Community 42 - "badRequest"
Cohesion: 0.04
Nodes (91): GET(), DELETE(), GET(), POST(), GET(), DELETE(), GET(), POST() (+83 more)

### Community 43 - "mcp/package.json"
Cohesion: 0.05
Nodes (40): author, bin, umami-mcp, dependencies, @modelcontextprotocol/server, @umami/api-client, zod, description (+32 more)

### Community 44 - "funnels/Funnel.tsx"
Cohesion: 0.06
Nodes (37): ProfileHeader(), metadata, WebsitesSettingsPage(), BoardFunnel(), EventDataFilterRow(), EventDataFilterRowProps, getEventDataDateRange(), OperatorSelect() (+29 more)

### Community 45 - "ks"
Cohesion: 0.08
Nodes (4): ci(), ge(), ks, me()

### Community 46 - "2fa/verify/route.ts"
Cohesion: 0.24
Nodes (18): POST(), mocks, POST(), mocks, POST(), mocks, serviceUnavailable(), generateBackupCodes() (+10 more)

### Community 47 - "Panel.tsx"
Cohesion: 0.05
Nodes (47): App(), metadata, ApiKeysPage(), ApiKeysTable(), metadata, DateRangeSetting(), CohortAddButton(), CohortsDataTable() (+39 more)

### Community 48 - "entities.ts"
Cohesion: 0.24
Nodes (15): ENTITY_TYPE, ROLES, UNKNOWN_UUID, createLink(), createPixel(), createTeam(), createWebsite(), deleteLink() (+7 more)

### Community 49 - "ReactQueryOptions"
Cohesion: 0.13
Nodes (24): PerformanceMetricsTable(), mocks, useAnalyticsQuery(), useAttributionQuery(), DateRange, useDateRangeQuery(), useFunnelQuery(), useGoalQuery() (+16 more)

### Community 50 - "mcp/src/index.ts"
Cohesion: 0.13
Nodes (25): createUmamiMcpHttpHandler(), CreateUmamiMcpHttpHandlerOptions, McpLogEvent, McpLogger, silentLogger, stderrLogger, AnyToolDefinition, ToolContext (+17 more)

### Community 51 - "seed/index.ts"
Cohesion: 0.15
Nodes (23): RevenueConfig, batchInsertEventData(), batchInsertEvents(), batchInsertRevenue(), batchInsertSessions(), clearDemoData(), createPrismaClient(), createWebsite() (+15 more)

### Community 52 - "SharePage.tsx"
Cohesion: 0.05
Nodes (57): excludedIds, LinkPage(), metadata, metadata, excludedIds, PixelPage(), PixelContext, PixelProvider() (+49 more)

### Community 53 - "clickhouse.ts"
Cohesion: 0.09
Nodes (36): CLICKHOUSE_BUCKET_FORMATS, CLICKHOUSE_DATE_FORMATS, connect(), enabled, EQUALITY_OPERATORS, findFirst(), findUnique(), getClient() (+28 more)

### Community 54 - "getRealtimeActivity.ts"
Cohesion: 0.23
Nodes (13): RealtimeActivity, RealtimeEvent, clickhouseQuery(), getRealtimeActivity(), relationalQuery(), getRealtimeData(), increment(), clickhouseQuery() (+5 more)

### Community 55 - "UpdateNotice.tsx"
Cohesion: 0.20
Nodes (9): UpdateNotice(), REPO_URL, UPDATES_URL, VERSION_CHECK, checkVersion(), initialState, store, initialState (+1 more)

### Community 56 - "defineTool"
Cohesion: 0.16
Nodes (25): isoTimestamp, toIso(), toFilterParams(), clamp(), DEFAULT_PAGE_SIZE, MAX_PAGE_SIZE, MAX_SESSION_ACTIVITY, pageInfo (+17 more)

### Community 57 - "LogoutPage.tsx"
Cohesion: 0.38
Nodes (4): LogoutPage(), dynamic, metadata, removeClientAuthToken()

### Community 58 - "proxy.ts"
Cohesion: 0.24
Nodes (13): apiHeaders, applyStaticScriptHeaders(), config, contentSecurityPolicy, customCollectEndpoint(), customScriptName(), customScriptUrl(), disableLogin() (+5 more)

### Community 59 - "app.ts"
Cohesion: 0.08
Nodes (34): ALL_SECTION_IDS, getSharePath(), selector(), ShareContext, ShareData, ShareProvider(), useShareTokenQuery(), Config (+26 more)

### Community 60 - "devDependencies"
Cohesion: 0.06
Nodes (31): devDependencies, babel-plugin-react-compiler, @biomejs/biome, dotenv-cli, jsdom, msw, @netlify/plugin-nextjs, openapi-typescript (+23 more)

### Community 61 - "helpers.ts"
Cohesion: 0.18
Nodes (17): teams, users, websites, addTeam(), addUser(), addWebsite(), Auth, authHeaders() (+9 more)

### Community 62 - "Heatmap.tsx"
Cohesion: 0.07
Nodes (45): ClickHeatmapView(), getDefaultScreenWidthBucket(), getNormalizedBucketPoints(), getScreenWidthBuckets(), getScreenWidthBucketWidth(), getScrollScreenWidthMetrics(), getSelectedScrollBuckets(), getSnapshotFrameHeight() (+37 more)

### Community 63 - "generators/sessions.ts"
Cohesion: 0.12
Nodes (25): browsersByDevice, DeviceInfo, DeviceType, deviceWeights, getRandomDevice(), osByDevice, screensByDevice, countryWeights (+17 more)

### Community 64 - "BoardViewHeader.tsx"
Cohesion: 0.23
Nodes (11): BoardCloneButton(), BoardEntityBadge(), BoardViewHeader(), useBoardEntityAvailability(), useBoardEntityBadgeProps(), LinkContext, LinkProvider(), useLinkQuery() (+3 more)

### Community 65 - "compilerOptions"
Cohesion: 0.07
Nodes (26): compilerOptions, allowJs, allowSyntheticDefaultImports, esModuleInterop, forceConsistentCasingInFileNames, incremental, isolatedModules, jsx (+18 more)

### Community 66 - "UmamiClient"
Cohesion: 0.13
Nodes (3): positional(), createClient(), UmamiClient

### Community 67 - "it"
Cohesion: 0.14
Nodes (4): Ds(), it, St, ui()

### Community 68 - "tn"
Cohesion: 0.15
Nodes (6): fr(), A(), E(), m(), ns(), tn

### Community 69 - "generate-api-client.ts"
Cohesion: 0.09
Nodes (20): check, document, execFileAsync, files, format(), HTTP_METHODS, HttpMethod, INCLUDED_AUDIENCES (+12 more)

### Community 70 - ".z"
Cohesion: 0.08
Nodes (4): Gs(), Hs(), qs(), Xs()

### Community 71 - ".normalize"
Cohesion: 0.09
Nodes (8): ji(), kt(), mr, tr, R(), Ut(), we(), yr

### Community 72 - "useBoard"
Cohesion: 0.18
Nodes (11): BoardControls(), BoardDesignHeader(), BoardDesignPage(), BoardViewBody(), BoardViewPage(), metadata, metadata, LinkControls() (+3 more)

### Community 73 - "source-analysis.ts"
Cohesion: 0.18
Nodes (25): analyzeSourceOperation(), applyConstraint(), booleanSchema(), collectDeclarations(), findHandler(), getLiteralValue(), getNumericStatus(), getPropertyName() (+17 more)

### Community 74 - "record/route.ts"
Cohesion: 0.05
Nodes (57): Cache, getRequestBodySize(), getUrlPath(), OPTIONS(), POST(), schema, parseRequestMock, GET() (+49 more)

### Community 75 - "api-client/package.json"
Cohesion: 0.08
Nodes (23): author, description, devDependencies, tsup, @types/node, typescript, vitest, exports (+15 more)

### Community 76 - "V"
Cohesion: 0.09
Nodes (3): De(), qi(), V

### Community 77 - "fetch.ts"
Cohesion: 0.19
Nodes (13): TwoFactorVerifyParams, useTwoFactorVerifyMutation(), loadData(), languageNames, useLanguageNames(), loadData(), ErrorResponse, FetchResponse (+5 more)

### Community 78 - "PropertyFilterRecord.tsx"
Cohesion: 0.06
Nodes (39): BoardCloneForm(), BoardEditForm(), DashboardContent(), DashboardViewPage(), metadata, TopNav(), SessionData(), Badge() (+31 more)

### Community 79 - "ar"
Cohesion: 0.16
Nodes (3): ar, dr(), pr()

### Community 80 - "app/layout.tsx"
Cohesion: 0.11
Nodes (16): generateMetadata(), inter, client, MessagesProvider(), Providers(), ErrorBoundary(), DemoIntroOverlay(), McpOsBackground() (+8 more)

### Community 81 - "store/websites.ts"
Cohesion: 0.36
Nodes (6): handleClick(), DateRange, setWebsiteDateCompare(), setWebsiteDateRange(), store, useWebsites

### Community 82 - "useDateParameters.test.ts"
Cohesion: 0.50
Nodes (3): localToUtcMock, toUtcMock, useDateRangeMock

### Community 83 - "useLocale"
Cohesion: 0.03
Nodes (164): CATEGORIES, componentDefinitions, CURRENCY_OPTIONS, definitionMap, LIMIT_OPTIONS, METRIC_TYPES, PIXEL_LINK_METRIC_TYPES, REVENUE_METRIC_TYPE_OPTIONS (+156 more)

### Community 84 - "lib/analytics-schema.ts"
Cohesion: 0.05
Nodes (73): loginOperation, loginResponseSchema, loginTeamSchema, loginUserSchema, operations, operations, operations, deleteWebsiteOperation (+65 more)

### Community 85 - "zt"
Cohesion: 0.12
Nodes (10): be(), Ie(), Ne(), nn(), or, rn, l(), h() (+2 more)

### Community 86 - "lib/auth.ts"
Cohesion: 0.16
Nodes (21): checkAuth(), log, parseShareToken(), saveAuth(), PARTIAL_AUTH_TOKEN_TYPE, ROLE_PERMISSIONS, SHARE_CONTEXT_HEADER, SHARE_TOKEN_HEADER (+13 more)

### Community 87 - "check-missing-messages.js"
Cohesion: 0.10
Nodes (19): allExtra, allMissing, buildNormalizedObject(), __dirname, en, enFlat, enKeys, enKeySet (+11 more)

### Community 88 - "generators/events.ts"
Cohesion: 0.14
Nodes (19): generateClickId(), getRandomReferrer(), organicCampaigns, PaidCampaign, paidCampaigns, referralSites, ReferrerInfo, ReferrerType (+11 more)

### Community 89 - "prisma/user.ts"
Cohesion: 0.08
Nodes (32): POST(), mocks, canEnforceTwoFactorAuthForUserMock, isTwoFactorConfiguredMock, parseRequestMock, prismaMock, prismaMockTransaction, updateUserMock (+24 more)

### Community 90 - "mcp/route.ts"
Cohesion: 0.19
Nodes (15): @umami/mcp, DELETE(), dynamic, GET(), handle(), handler, log, logger (+7 more)

### Community 91 - "BoardEditColumn.tsx"
Cohesion: 0.33
Nodes (12): getDefaultValues(), getComponentDefinition(), getDefaultValues(), BoardComponentRenderer, BoardComponentRendererComponent(), BoardEditBody(), BoardEditColumn(), BoardViewColumn() (+4 more)

### Community 92 - "[sessionId]/route.test.ts"
Cohesion: 0.10
Nodes (29): dynamic, GET(), GET(), POST(), DELETE(), GET(), POST(), DELETE() (+21 more)

### Community 93 - "getPerformance.ts"
Cohesion: 0.30
Nodes (11): getPerformance(), PerformanceParameters, PerformanceResult, mocks, parameters, clickhouseQuery(), getPerformanceChart(), relationalQuery() (+3 more)

### Community 94 - "tracker/index.ts"
Cohesion: 0.11
Nodes (17): BeforeSend, CustomEventFunction, EventData, EventDataValue, EventProperties, MetricEntry, PageViewProperties, Payload (+9 more)

### Community 95 - "Contributing to Umami"
Cohesion: 0.11
Nodes (16): Branching, Contributing to Umami, Development Setup, License, Reporting Issues, Submitting a Pull Request, Build the Application, Configure Umami (+8 more)

### Community 96 - "tools/index.ts"
Cohesion: 0.18
Nodes (11): getWebsiteDateRange, getRealtime, getRevenue, runAttribution, runFunnel, runJourney, runRetention, websiteId (+3 more)

### Community 97 - "download-country-names.js"
Cohesion: 0.36
Nodes (7): asyncForEach(), dest, download(), downloadFile(), files, getUrl(), src

### Community 98 - "getEventDataArraySeries.ts"
Cohesion: 0.17
Nodes (14): EventDataSeriesPoint, EventPropertyFilter, clickhouseQuery(), getEventDataArraySeries(), relationalQuery(), clickhouseQuery(), getEventDataPropertySeries(), relationalQuery() (+6 more)

### Community 99 - "declaration.d.ts"
Cohesion: 0.12
Nodes (16): bcryptjs, chartjs-adapter-date-fns, *.css, date-fns-tz, debug, *.json, jsonwebtoken, md5 (+8 more)

### Community 100 - "next.config.ts"
Cohesion: 0.14
Nodes (10): apiHeaders, defaultHeaders, headers, isVercel, redirects, rewrites, trackerHeaders, withNextIntl (+2 more)

### Community 101 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, isolatedModules, lib, module, moduleResolution (+7 more)

### Community 102 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, ignoreDeprecations, isolatedModules, lib, module, moduleResolution (+7 more)

### Community 103 - "BoardProvider.tsx"
Cohesion: 0.26
Nodes (11): BoardContext, BoardContextValue, BoardProvider(), createDefaultBoard(), LayoutGetter, sanitizeBoardParameters(), createDefaultBoard(), DashboardProvider() (+3 more)

### Community 104 - "BoardEditBody.tsx"
Cohesion: 0.28
Nodes (8): BUTTON_ROW_HEIGHT, MAX_COLUMNS, MAX_ROW_HEIGHT, MIN_COLUMN_WIDTH, MIN_ROW_HEIGHT, BoardEditRow(), BoardViewRow(), BoardColumn

### Community 105 - "getFunnel.ts"
Cohesion: 0.17
Nodes (14): getAddIntervalQuery(), clickhouseQuery(), buildEventDataFilters(), getFunnelQuery(), formatResults(), FunnelResult, FunnelStep, FunnelStepFilter (+6 more)

### Community 106 - "compilerOptions"
Cohesion: 0.12
Nodes (15): compilerOptions, declaration, incremental, noEmit, noImplicitAny, outDir, rootDir, sourceMap (+7 more)

### Community 107 - "tool.ts"
Cohesion: 0.23
Nodes (12): DescribedError, describeError(), ErrorContext, McpToolErrorCode, resourceLabel(), sanitizeDetails(), errorResult(), getSessionId() (+4 more)

### Community 108 - "event-properties.ts"
Cohesion: 0.25
Nodes (6): DATA_TYPES, dataTypeInput, getEventProperties, PropertyRow, StatsRow, ValueRow

### Community 109 - "ApiClient"
Cohesion: 0.25
Nodes (10): ApiClient, TestFixtures, assertStatus(), createUser(), rpc(), ensureEntity(), ensureTeam(), ensureUser() (+2 more)

### Community 110 - "Migrating from the hand-written `@umami/api-client`"
Cohesion: 0.14
Nodes (12): Compatibility overloads, Errors, Method names, Migrating from the hand-written `@umami/api-client`, Triage of the old surface, What changed, Errors, Escape hatch (+4 more)

### Community 112 - "subscription.ts"
Cohesion: 0.29
Nodes (9): CLOUD_FREE_TEAM_LIMIT, CLOUD_FREE_WEBSITE_LIMIT, CLOUD_PRO_TEAM_LIMIT, CLOUD_PRO_WEBSITE_LIMIT, DEFAULT_SUBSCRIPTION, getCloudTeamLimit(), getCloudWebsiteLimit(), Subscription (+1 more)

### Community 113 - "SharePage.test.tsx"
Cohesion: 0.19
Nodes (6): initTheme, mockShare, resetTestNavigation(), setTestUrl(), testNavigation, ResizeObserver

### Community 114 - "getPageviewExpandedMetrics.ts"
Cohesion: 0.23
Nodes (12): GROUPED_DOMAINS, clickhouseQuery(), getPageviewColumn(), getPageviewExpandedMetrics(), PageviewExpandedMetricsData, PageviewExpandedMetricsParameters, relationalQuery(), loadModule() (+4 more)

### Community 115 - "UmamiRedisClient"
Cohesion: 0.24
Nodes (4): getClient(), log, logError(), UmamiRedisClient

### Community 116 - "app.json"
Cohesion: 0.15
Nodes (12): addons, description, generator, required, description, env, APP_SECRET, keywords (+4 more)

### Community 117 - "EVENT_TYPE"
Cohesion: 0.10
Nodes (23): EVENT_TYPE, fetchSession(), PropertyValue, clickhouseQuery(), formatResults(), getWebsiteListCharts(), relationalQuery(), WebsiteListChartPoint (+15 more)

### Community 118 - "LoginTwoFactorPage.tsx"
Cohesion: 0.36
Nodes (8): LoginForm(), LoginTwoFactorPage(), SvgLogo(), setClientAuthToken(), consumeReturnUrl(), isSafeReturnUrl(), setReturnUrl(), setUser()

### Community 119 - "download-language-names.js"
Cohesion: 0.36
Nodes (7): asyncForEach(), dest, download(), downloadFile(), files, getUrl(), src

### Community 120 - "getRevenueChart.ts"
Cohesion: 0.24
Nodes (10): clickhouseQuery(), getRevenueChart(), relationalQuery(), RevenueChartResult, clickhouseQuery(), getRevenueStats(), relationalQuery(), RevenueStatsResult (+2 more)

### Community 121 - "index.d.ts"
Cohesion: 0.15
Nodes (12): CustomEventFunction, EventData, EventDataValue, EventProperties, PageViewProperties, NOTE: event names will be truncated past 50 characters, NOTE: event names will be truncated past 50 characters, NOTE: event names will be truncated past 50 characters (+4 more)

### Community 123 - "compilerOptions"
Cohesion: 0.17
Nodes (11): ./tsconfig.tracker.json, compilerOptions, declaration, emitDeclarationOnly, noEmit, outDir, removeComments, rootDir (+3 more)

### Community 124 - "cache.ts"
Cohesion: 0.60
Nodes (3): setValue(), store, useCache

### Community 125 - "saas.ts"
Cohesion: 0.10
Nodes (20): CustomEventConfig, JourneyConfig, PageConfig, SiteConfig, BLOG_SESSIONS_PER_DAY, BLOG_WEBSITE_DOMAIN, BLOG_WEBSITE_NAME, blogCustomEvents (+12 more)

### Community 126 - "seed/utils.ts"
Cohesion: 0.22
Nodes (8): EventData, generateRevenue(), generateRevenueForEvents(), RevenueData, generateDatesBetween(), randomFloat(), subDays(), uuid()

### Community 127 - "field-descriptions.ts"
Cohesion: 0.33
Nodes (9): applyFieldDescriptions(), dashboardDescriptions, describeContent(), describeParameters(), describeSchema(), fieldDescriptions, isObject(), JsonObject (+1 more)

### Community 128 - "TwoFactorSetupModal.tsx"
Cohesion: 0.31
Nodes (4): focusInput(), OtpInput(), OtpInputProps, TwoFactorSetupModalProps

### Community 129 - "[userId]/2fa/contract.generated.ts"
Cohesion: 0.40
Nodes (4): operation1, operation2, operation3, operations

### Community 130 - "telemetry.js"
Cohesion: 0.32
Nodes (4): run(), pkg, require, sendTelemetry()

### Community 131 - ".update"
Cohesion: 0.22
Nodes (3): cs, is, Ys()

### Community 132 - "[boardId]/contract.generated.ts"
Cohesion: 0.40
Nodes (4): operation1, operation2, operation3, operations

### Community 133 - "getEventDataDateSeries.ts"
Cohesion: 0.33
Nodes (7): EventDataDateSeriesPoint, clickhouseQuery(), getEventDataDateSeries(), relationalQuery(), clickhouseQuery(), getSessionDataDateSeries(), relationalQuery()

### Community 134 - "check-db.js"
Cohesion: 0.29
Nodes (8): adapter, applyMigration(), checkConnection(), checkDatabaseVersion(), checkEnv(), prisma, success(), url

### Community 135 - "test-api.ts"
Cohesion: 0.29
Nodes (10): capture(), composeArgs(), isPortFree(), LOG_FILE, main(), Options, parseArgs(), ROOT_DIR (+2 more)

### Community 136 - "getAttribution.ts"
Cohesion: 0.22
Nodes (7): clickhouseQuery(), getModelQuery(), getUTMQuery(), relationalQuery(), parameters, parseFiltersResult, { state, prismaRawQuery, prismaParseFilters, clickhouseRawQuery, clickhouseParseFilters }

### Community 137 - "compilerOptions"
Cohesion: 0.18
Nodes (10): compilerOptions, declaration, module, moduleResolution, noEmit, outDir, target, extends (+2 more)

### Community 138 - "getSessionDataNumericSeries.ts"
Cohesion: 0.33
Nodes (7): TimeSeriesValue, clickhouseQuery(), getEventDataNumericSeries(), relationalQuery(), clickhouseQuery(), getSessionDataNumericSeries(), relationalQuery()

### Community 139 - "api-url.ts"
Cohesion: 0.36
Nodes (8): ApiUrlOptions, APP_ROUTE_PATTERNS, getApiUrl(), isAbsoluteUrl(), isAppRoute(), joinPath(), trimLeadingSlash(), trimTrailingSlash()

### Community 140 - "LoginPage.tsx"
Cohesion: 0.32
Nodes (5): LoginPage(), LoginPageWrapper(), dynamic, metadata, metadata

### Community 141 - "TeamProvider.tsx"
Cohesion: 0.24
Nodes (6): AdminTeamPage(), metadata, metadata, TeamSettingsPage(), TeamContext, TeamProvider()

### Community 142 - "WebsiteSettingsPage.tsx"
Cohesion: 0.14
Nodes (10): metadata, metadata, WebsiteSettingsPage(), metadata, metadata, SettingsPage(), WebsiteSettings(), WebsiteLayout() (+2 more)

### Community 143 - "params.ts"
Cohesion: 0.13
Nodes (19): fields, labels, nav, setup(), FilterEditFormProps, labels, messages, OPERATORS (+11 more)

### Community 144 - "fields/route.test.ts"
Cohesion: 0.40
Nodes (4): canViewWebsiteSectionMock, getEventDataFieldsMock, getQueryFiltersMock, parseRequestMock

### Community 145 - "@umami/mcp"
Cohesion: 0.25
Nodes (7): Example prompts, Local / stdio, Programmatic use, Remote: self-hosted, Remote: Umami Cloud, Tools, @umami/mcp

### Community 146 - "react.ts"
Cohesion: 0.46
Nodes (7): cloneChildren(), countChildren(), getFragmentChildren(), isValidChild(), mapChildren(), ReactElementWithChildren, renderChildren()

### Community 147 - "lib/utils.ts"
Cohesion: 0.43
Nodes (5): chunkArray(), ensureArray(), hook(), shuffleArray(), sleep()

### Community 148 - "getWebsiteEventStats.ts"
Cohesion: 0.36
Nodes (6): clickhouseQuery(), getWebsiteEventStats(), relationalQuery(), loadModule(), parseFiltersResult, WebsiteEventStatsData

### Community 149 - "getWebsiteStats.ts"
Cohesion: 0.12
Nodes (19): EVENT_COLUMNS, clickhouseQuery(), getWebsiteStats(), relationalQuery(), loadModule(), parseFiltersResult, WebsiteStatsData, clickhouseQuery() (+11 more)

### Community 150 - "api/tsconfig.json"
Cohesion: 0.25
Nodes (7): compilerOptions, rootDir, types, exclude, extends, include, ../../tsconfig.json

### Community 151 - "activity/route.test.ts"
Cohesion: 0.29
Nodes (6): canViewWebsiteSectionMock, getLinkedDistinctIdsMock, getLinkedSessionIdsMock, getQueryFiltersMock, getSessionActivityMock, parseRequestMock

### Community 153 - "OpenAPI contracts"
Cohesion: 0.29
Nodes (6): Adding an operation, Commands, Generated API client, OpenAPI contracts, Operation IDs, Summaries and descriptions

### Community 154 - "useWebsiteListChartsQuery.ts"
Cohesion: 0.48
Nodes (6): useLinkListChartsQuery(), useListChartsQuery(), usePixelListChartsQuery(), useWebsiteListChartsQuery(), WebsiteListChartsResponse, WebsiteListChartData

### Community 155 - "two-factor.spec.ts"
Cohesion: 0.48
Nodes (5): nextCode(), secondsUntilNextStep(), sleep(), wrongCode(), NOTE: the partial token is currently accepted as a full session by

### Community 156 - "Report API migration"
Cohesion: 0.33
Nodes (5): Calculation endpoints, Compatibility routing and removal gate, Report API migration, Saved definitions, Validation

### Community 158 - "bump-components.js"
Cohesion: 0.33
Nodes (5): defaultPackage, distDir, [major, minor], packageFile, published

### Community 159 - "seed-data.ts"
Cohesion: 0.53
Nodes (5): checkEnvironment(), main(), parseArgs(), printHelp(), SeedConfig

### Community 160 - "status/route.ts"
Cohesion: 0.40
Nodes (4): GET(), KEY, mocks, parseRequestMock

### Community 161 - "Dependabot remediation — 2026-09-11"
Cohesion: 0.40
Nodes (4): Changes, Dependabot remediation — 2026-09-11, Validation, Verified versions

### Community 162 - "How to deploy umami on podman"
Cohesion: 0.40
Nodes (4): Compatibility, How to deploy umami on podman, How to use, Install systemd service (optional)

### Community 164 - "[linkId]/contract.generated.ts"
Cohesion: 0.40
Nodes (4): operation1, operation2, operation3, operations

### Community 165 - "[shareId]/contract.generated.ts"
Cohesion: 0.40
Nodes (4): operation1, operation2, operation3, operations

### Community 166 - "values/route.test.ts"
Cohesion: 0.40
Nodes (4): canViewWebsiteSectionMock, getEventDataValuesMock, getQueryFiltersMock, parseRequestMock

### Community 167 - "[teamId]/users/[userId]/contract.generated.ts"
Cohesion: 0.40
Nodes (4): operation1, operation2, operation3, operations

### Community 168 - "api/users/[userId]/contract.generated.ts"
Cohesion: 0.40
Nodes (4): operation1, operation2, operation3, operations

### Community 169 - "[annotationId]/contract.generated.ts"
Cohesion: 0.40
Nodes (4): operation1, operation2, operation3, operations

### Community 170 - "[segmentId]/contract.generated.ts"
Cohesion: 0.40
Nodes (4): operation1, operation2, operation3, operations

### Community 171 - "api/teams/contract.generated.ts"
Cohesion: 0.50
Nodes (3): operation1, operation2, operations

### Community 172 - "segments/contract.generated.ts"
Cohesion: 0.50
Nodes (3): operation1, operation2, operations

### Community 173 - "[boardId]/shares/contract.generated.ts"
Cohesion: 0.50
Nodes (3): operation1, operation2, operations

### Community 174 - "dashboard/contract.generated.ts"
Cohesion: 0.50
Nodes (3): operation1, operation2, operations

### Community 176 - "[pixelId]/contract.generated.ts"
Cohesion: 0.40
Nodes (4): operation1, operation2, operation3, operations

### Community 177 - "[teamId]/contract.generated.ts"
Cohesion: 0.40
Nodes (4): operation1, operation2, operation3, operations

### Community 179 - "[teamId]/users/contract.generated.ts"
Cohesion: 0.50
Nodes (3): operation1, operation2, operations

### Community 180 - "api/boards/contract.generated.ts"
Cohesion: 0.50
Nodes (3): operation1, operation2, operations

### Community 181 - "api/links/contract.generated.ts"
Cohesion: 0.50
Nodes (3): operation1, operation2, operations

### Community 183 - "[websiteId]/shares/contract.generated.ts"
Cohesion: 0.50
Nodes (3): operation1, operation2, operations

### Community 184 - "react-zen.d.ts"
Cohesion: 0.50
Nodes (3): SelectProps, TooltipProps, @umami/react-zen

### Community 185 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

### Community 202 - "UserTwoFactorSettings.tsx"
Cohesion: 0.14
Nodes (13): metadata, UserPage(), UserContext, UserProvider(), UserSettings(), UserTwoFactorSettings(), UserWebsites(), TeamTwoFactorSettings() (+5 more)

### Community 210 - "parseRequest"
Cohesion: 0.12
Nodes (32): GET(), POST(), GET(), POST(), GET(), POST(), GET(), POST() (+24 more)

### Community 219 - "useNavigation"
Cohesion: 0.04
Nodes (93): AdminNav(), AdminWebsitesTable(), BoardDesignButton(), BoardEditButton(), BoardShareDialog(), BoardEditPage(), metadata, BoardsDataTable() (+85 more)

### Community 228 - "RealtimePage.tsx"
Cohesion: 0.13
Nodes (19): LinkPanels(), PixelPanels(), metadata, RealtimePage(), RealtimePaths(), RealtimeReferrers(), AttributionTable(), WebsitePanels() (+11 more)

## Knowledge Gaps
- **1568 isolated node(s):** `name`, `description`, `keywords`, `website`, `repository` (+1563 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1911 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@umami/mcp` connect `mcp/route.ts` to `package.json`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Why does `useMessages()` connect `useMessages` to `TwoFactorSetupModal.tsx`, `useLoginQuery`, `useApi`, `useMobile`, `boards.ts`, `MetricLabel.tsx`, `params.ts`, `useDateParameters`, `svg/index.ts`, `funnels/Funnel.tsx`, `Panel.tsx`, `SharePage.tsx`, `UpdateNotice.tsx`, `BoardViewHeader.tsx`, `useBoard`, `UserTwoFactorSettings.tsx`, `PropertyFilterRecord.tsx`, `app/layout.tsx`, `useLocale`, `BoardEditColumn.tsx`, `useNavigation`, `RealtimePage.tsx`, `BoardProvider.tsx`, `LoginTwoFactorPage.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Why does `defineOperation()` connect `operation.ts` to `[userId]/2fa/contract.generated.ts`, `[boardId]/contract.generated.ts`, `[websiteId]/analytics-schema.ts`, `[linkId]/contract.generated.ts`, `[shareId]/contract.generated.ts`, `[teamId]/users/[userId]/contract.generated.ts`, `api/users/[userId]/contract.generated.ts`, `[annotationId]/contract.generated.ts`, `[segmentId]/contract.generated.ts`, `api/teams/contract.generated.ts`, `segments/contract.generated.ts`, `[boardId]/shares/contract.generated.ts`, `dashboard/contract.generated.ts`, `status/contract.generated.ts`, `[pixelId]/contract.generated.ts`, `[teamId]/contract.generated.ts`, `[teamId]/users/contract.generated.ts`, `api/boards/contract.generated.ts`, `api/links/contract.generated.ts`, `[websiteId]/shares/contract.generated.ts`, `2fa/verify/contract.generated.ts`, `admin/teams/contract.generated.ts`, `[teamId]/links/contract.generated.ts`, `sso/contract.generated.ts`, `auth/verify/contract.generated.ts`, `heartbeat/contract.generated.ts`, `[userId]/websites/contract.generated.ts`, `[websiteId]/contract.generated.ts`, `[userId]/teams/contract.generated.ts`, `event-data/contract.generated.ts`, `[eventId]/contract.generated.ts`, `event-data-pivot/array-series/contract.generated.ts`, `event-data-pivot/contract.generated.ts`, `expanded/contract.generated.ts`, `recorder/contract.generated.ts`, `sessions/contract.generated.ts`, `session-data/properties/contract.generated.ts`, `activity/contract.generated.ts`, `[sessionId]/properties/contract.generated.ts`, `lib/analytics-schema.ts`, `[sessionId]/replays/contract.generated.ts`, `transfer/contract.generated.ts`, `[websiteId]/values/contract.generated.ts`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Are the 16 inferred relationships involving `parseRequest()` (e.g. with `status/route.test.ts` and `2fa/route.test.ts`) actually correct?**
  _`parseRequest()` has 16 INFERRED edges - model-reasoned connections that need verification._
- **What connects `name`, `description`, `keywords` to the rest of the system?**
  _1568 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `operation.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.01228878648233487 - nodes in this community are weakly interconnected._
- **Should `json` be split into smaller, more focused modules?**
  _Cohesion score 0.05761128876706766 - nodes in this community are weakly interconnected._