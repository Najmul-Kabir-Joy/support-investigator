# modules/retrieval

Reserved for evidence retrieval over the indexed corpus: documentation-only
vector search, hybrid (vector + full-text) search including release notes,
and retrieval that also spans public issues — with optional reranking if an
evaluation shows it earns its cost.

Not implemented yet. No embeddings, indexing, or query code exists in this
module. Any future retrieval query must enforce visibility and source
filters before evidence is returned to `investigations`.
