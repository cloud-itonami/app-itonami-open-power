<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-open-power — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-open-power-v1`
- **Display Name**: Open Power Distribution Grid
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `openPowerDistributionGridToRepositoryAnchor` -> `gov.RepositoryAnchor`, `openPowerDistributionGridToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Substation` (PK: `entityId`) — A physical substation in the distribution grid that houses transformers and serves as a node connecting upstream transmission to downstream feeders.
- `Feeder` (PK: `entityId`) — A distribution feeder that branches from a substation and delivers power to downstream grid assets and consumers.
- `DistributionTransformer` (PK: `entityId`) — A distribution transformer that steps down voltage from medium to low voltage for consumer delivery.
- `GridAsset` (PK: `entityId`) — A generic grid asset such as a circuit breaker, switch, pole, or cable segment within the distribution network.
- `MeterReading` (PK: `entityId`) — A recorded meter reading capturing energy consumption data at a specific point in time for billing and load analysis.
- `OutageEvent` (PK: `entityId`) — A recorded power outage event tracking the occurrence, scope, and resolution of a distribution grid interruption.
