#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="177"
SKILL_SLUG="sls-b2b-prospecting-outreach"
REPO_URL="https://github.com/vbc-official/sls-b2b-prospecting-outreach.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Danh sách tài khoản mục tiêu (Target Account List)" "Tên công ty, website, quy mô, chức danh người liên hệ, email công việc hoặc hồ sơ LinkedIn đã xác thực."
  printf '  - %s: %s\n' "Tài liệu ICP & Nỗi đau ngành" "2-3 vấn đề cấp bách nhất mà chức danh mục tiêu đang gặp phải và kết quả định lượng sản phẩm mang lại."
  printf '  - %s: %s\n' "Bằng chứng xã hội (Social Proof)" "Case study cùng ngành, số liệu cải thiện cụ thể (ví dụ: giảm 30% chi phí, tiết kiệm 10 giờ/tuần) và tên khách hàng tham chiếu."
  printf '  - %s: %s\n' "Hạ tầng gửi & Kênh liên hệ" "Tên miền gửi email phụ (Secondary Domain) đã cấu hình SPF/DKIM/DMARC, tài khoản LinkedIn và đầu số Voice Brandname."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Lịch trình chuỗi tiếp cận đa kênh (Sequence Blueprint) 7-10 điểm chạm trong 21 ngày."
  printf '%s\n' "2. [ ] Bộ mẫu 5 Cold Email, 3 tin nhắn LinkedIn và 1 kịch bản mở đầu Cold Call theo từng Persona."
  printf '%s\n' "3. [ ] Checklist kiểm tra kỹ thuật tên miền (SPF, DKIM, DMARC) và tuân thủ chống tin nhắn/cuộc gọi rác."
  printf '%s\n' "4. [ ] Bảng theo dõi hiệu quả chiến dịch (Open Rate, Reply Rate, Positive Reply, Meetings Booked)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
