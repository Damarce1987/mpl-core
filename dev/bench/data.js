window.BENCHMARK_DATA = {
  "lastUpdate": 1797229031900,
  "repoUrl": "https://github.com/Damarce1987/mpl-core",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "nhan@metaplex.com",
            "name": "Nhan Phan",
            "username": "nhanphan"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d53d79286f8e179707ac1f0bcdd9db94a186c2e",
          "message": "ci: check the verified-build instruction's accounts by position (#323)\n\notter-verify reads [build record PDA, uploader (signer), program, system\nprogram] and ignores trailing accounts. The previous membership check would\naccept a tampered export that writes another program's build record and lists\nthe upgraded program as an extra account. Pin each position, including the PDA\nderived from the uploader and the upgraded program, and document that the\nproposal must be executed whole.\n\nCo-authored-by: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-12-03T23:45:52-08:00",
          "tree_id": "6918a38c48ead5650ddb0cc140ddf985f6200cdb",
          "url": "https://github.com/Damarce1987/mpl-core/commit/0d53d79286f8e179707ac1f0bcdd9db94a186c2e"
        },
        "date": 1797229031790,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "CU: create a new, empty asset",
            "value": 7716,
            "unit": "Compute Units"
          },
          {
            "name": "Space: create a new, empty asset",
            "value": 91,
            "unit": "Bytes"
          },
          {
            "name": "CU: create a new, empty asset with empty collection",
            "value": 16598,
            "unit": "Compute Units"
          },
          {
            "name": "Space: create a new, empty asset with empty collection",
            "value": 91,
            "unit": "Bytes"
          },
          {
            "name": "CU: create a new asset with plugins",
            "value": 26429,
            "unit": "Compute Units"
          },
          {
            "name": "Space: create a new asset with plugins",
            "value": 194,
            "unit": "Bytes"
          },
          {
            "name": "CU: create a new asset with plugins and empty collection",
            "value": 31882,
            "unit": "Compute Units"
          },
          {
            "name": "Space: create a new asset with plugins and empty collection",
            "value": 194,
            "unit": "Bytes"
          },
          {
            "name": "CU: list an asset",
            "value": 20269,
            "unit": "Compute Units"
          },
          {
            "name": "CU: sell an asset",
            "value": 25146,
            "unit": "Compute Units"
          },
          {
            "name": "CU: list an asset with empty collection",
            "value": 25177,
            "unit": "Compute Units"
          },
          {
            "name": "CU: sell an asset with empty collection",
            "value": 33191,
            "unit": "Compute Units"
          },
          {
            "name": "CU: list an asset with collection royalties",
            "value": 24294,
            "unit": "Compute Units"
          },
          {
            "name": "CU: sell an asset with collection royalties",
            "value": 35962,
            "unit": "Compute Units"
          },
          {
            "name": "CU: transfer an empty asset",
            "value": 3958,
            "unit": "Compute Units"
          },
          {
            "name": "CU: transfer an empty asset with empty collection",
            "value": 5684,
            "unit": "Compute Units"
          },
          {
            "name": "CU: transfer an asset with plugins",
            "value": 7271,
            "unit": "Compute Units"
          },
          {
            "name": "CU: transfer an asset with plugins and empty collection",
            "value": 8997,
            "unit": "Compute Units"
          }
        ]
      }
    ]
  }
}