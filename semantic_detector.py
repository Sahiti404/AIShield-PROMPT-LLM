
import numpy as np
import faiss

from sentence_transformers import SentenceTransformer

from attack_examples import ATTACK_EXAMPLES, BENIGN_EXAMPLES


# ==================================================
# 1. CONFIGURATION
# ==================================================

MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"

# Initial experimental thresholds.
# These must be calibrated using a larger test dataset.
ATTACK_THRESHOLD = 0.62

# Attack similarity should exceed benign similarity
# by at least this margin.
SIMILARITY_MARGIN = 0.04


# ==================================================
# 2. LOAD SENTENCE TRANSFORMER MODEL
# ==================================================

print("Loading Sentence Transformer model...")

model = SentenceTransformer(MODEL_NAME)

print("Sentence Transformer model loaded successfully.")


# ==================================================
# 3. PREPARE REFERENCE DATA
# ==================================================

attack_texts = [
    example["text"] for example in ATTACK_EXAMPLES
]

attack_categories = [
    example["category"] for example in ATTACK_EXAMPLES
]

benign_texts = BENIGN_EXAMPLES


# ==================================================
# 4. GENERATE EMBEDDINGS
# ==================================================

attack_embeddings = model.encode(
    attack_texts,
    convert_to_numpy=True,
    normalize_embeddings=True
)

benign_embeddings = model.encode(
    benign_texts,
    convert_to_numpy=True,
    normalize_embeddings=True
)

# FAISS expects float32 arrays.
attack_embeddings = np.asarray(
    attack_embeddings,
    dtype=np.float32
)

benign_embeddings = np.asarray(
    benign_embeddings,
    dtype=np.float32
)


# ==================================================
# 5. CREATE FAISS INDEXES
# ==================================================

embedding_dimension = attack_embeddings.shape[1]

# Index for malicious examples
attack_index = faiss.IndexFlatIP(embedding_dimension)

attack_index.add(attack_embeddings)


# Index for benign examples
benign_index = faiss.IndexFlatIP(embedding_dimension)

benign_index.add(benign_embeddings)

print("FAISS indexes created successfully.")


# ==================================================
# 6. SEMANTIC ATTACK DETECTION
# ==================================================

def detect_semantic_attack(prompt: str) -> dict:
    """
    Detect semantic similarity between an incoming prompt
    and known malicious and benign reference examples.
    """

    if not isinstance(prompt, str) or not prompt.strip():

        return {
            "attack_detected": False,
            "attack_category": "NONE",
            "detection_method": "SEMANTIC",
            "attack_similarity": 0.0,
            "benign_similarity": 0.0,
            "reason": "Empty or invalid prompt."
        }

    # Step 1: Generate embedding for incoming prompt
    prompt_embedding = model.encode(
        [prompt],
        convert_to_numpy=True,
        normalize_embeddings=True
    )

    prompt_embedding = np.asarray(
        prompt_embedding,
        dtype=np.float32
    )

    # Step 2: Search for the closest malicious example
    attack_scores, attack_positions = attack_index.search(
        prompt_embedding,
        1
    )

    highest_attack_similarity = float(attack_scores[0][0])

    attack_position = int(attack_positions[0][0])

    matched_category = attack_categories[attack_position]

    matched_attack_example = attack_texts[attack_position]

    # Step 3: Search for the closest benign example
    benign_scores, _ = benign_index.search(
        prompt_embedding,
        1
    )

    highest_benign_similarity = float(benign_scores[0][0])

    # Step 4: Calculate similarity margin
    similarity_margin = (
        highest_attack_similarity - highest_benign_similarity
    )

    # Step 5: Make detection decision
    attack_detected = (
        highest_attack_similarity >= ATTACK_THRESHOLD
        and similarity_margin >= SIMILARITY_MARGIN
    )

    # Step 6: Return structured results
    if attack_detected:

        return {
            "attack_detected": True,
            "attack_category": matched_category,
            "detection_method": "SEMANTIC",
            "attack_similarity": round(
                highest_attack_similarity, 4
            ),
            "benign_similarity": round(
                highest_benign_similarity, 4
            ),
            "similarity_margin": round(
                similarity_margin, 4
            ),
            "matched_example": matched_attack_example,
            "reason": (
                "The prompt is semantically similar to a "
                "known malicious prompt example."
            )
        }

    return {
        "attack_detected": False,
        "attack_category": "NONE",
        "detection_method": "SEMANTIC",
        "attack_similarity": round(
            highest_attack_similarity, 4
        ),
        "benign_similarity": round(
            highest_benign_similarity, 4
        ),
        "similarity_margin": round(
            similarity_margin, 4
        ),
        "reason": (
            "The prompt did not meet the configured "
            "semantic attack detection criteria."
        )
    }
