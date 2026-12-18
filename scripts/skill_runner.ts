import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "177",
  "slug": "sls-b2b-prospecting-outreach",
  "title": "Chiến dịch tiếp cận khách hàng B2B lạnh đa kênh (Email, LinkedIn, Phone)",
  "description": "Thiết kế chuỗi tiếp cận khách hàng B2B tiềm năng (Outbound Prospecting) kết hợp Cold Email, LinkedIn và Cold Call theo kịch bản cá nhân hóa, đảm bảo tỷ lệ mở, tỷ lệ phản hồi và tuân thủ quy định chống spam.",
  "category": "Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Danh sách tài khoản mục tiêu (Target Account List)",
      "detail": "Tên công ty, website, quy mô, chức danh người liên hệ, email công việc hoặc hồ sơ LinkedIn đã xác thực."
    },
    {
      "field": "Tài liệu ICP & Nỗi đau ngành",
      "detail": "2-3 vấn đề cấp bách nhất mà chức danh mục tiêu đang gặp phải và kết quả định lượng sản phẩm mang lại."
    },
    {
      "field": "Bằng chứng xã hội (Social Proof)",
      "detail": "Case study cùng ngành, số liệu cải thiện cụ thể (ví dụ: giảm 30% chi phí, tiết kiệm 10 giờ/tuần) và tên khách hàng tham chiếu."
    },
    {
      "field": "Hạ tầng gửi & Kênh liên hệ",
      "detail": "Tên miền gửi email phụ (Secondary Domain) đã cấu hình SPF/DKIM/DMARC, tài khoản LinkedIn và đầu số Voice Brandname."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Làm sạch dữ liệu và phân nhóm cá nhân hóa",
      "actions": [
        "Kiểm tra tính hợp lệ của email (Email Verification) để giữ tỷ lệ Bounce dưới 2%, loại bỏ các số nằm trong danh sách DNC (Do Not Call).",
        "Nghiên cứu nhanh 3 phút mỗi khách hàng (tin tức công ty, bài đăng LinkedIn, tin tuyển dụng) để tạo câu mở đầu cá nhân hóa (Icebreaker)."
      ]
    },
    {
      "stepTitle": "Thiết kế chuỗi đa kênh 14-21 ngày (Outreach Sequence)",
      "actions": [
        "Sắp xếp 7-10 điểm chạm luân phiên qua Email, LinkedIn (kết nối, tương tác, nhắn tin) và Cold Call trong 3 tuần.",
        "Đảm bảo mỗi điểm chạm mang lại một góc nhìn giá trị mới (bài toán, case study, dữ liệu thị trường) thay vì chỉ hỏi 'Anh/chị đã đọc email chưa?'."
      ]
    },
    {
      "stepTitle": "Soạn thảo mẫu thông điệp cho từng kênh",
      "actions": [
        "Viết Cold Email ngắn gọn dưới 120 từ gồm: Tiêu đề gợi tò mò, Câu mở đầu cá nhân hóa, Nỗi đau + Giá trị định lượng, Lời kêu gọi hành động (CTA) nhẹ nhàng.",
        "Soạn kịch bản mở đầu Cold Call 30 giây theo cấu trúc: Xin phép lịch sự - Lý do gọi gắn với bối cảnh khách hàng - Câu hỏi mở khơi gợi vấn đề."
      ]
    },
    {
      "stepTitle": "Thiết lập kỹ thuật gửi và tuân thủ chống spam",
      "actions": [
        "Giới hạn số lượng email gửi mỗi hộp thư ở mức 30-50 email/ngày sau khi làm ấm (Warm-up) tên miền phụ, tránh gửi hàng loạt vào giờ cao điểm lọc spam.",
        "Đính kèm tùy chọn từ chối nhận thông tin (Opt-out) rõ ràng ở cuối email và sử dụng định danh cuộc gọi hợp lệ theo Nghị định 91/2020/NĐ-CP."
      ]
    },
    {
      "stepTitle": "Đo lường A/B Testing và tối ưu tỷ lệ hẹn gặp",
      "actions": [
        "Theo dõi các chỉ số theo tuần: Tỷ lệ mở (>= 45%), Tỷ lệ phản hồi (>= 5%), Tỷ lệ đặt lịch hẹn thành công (Meeting Booked Rate).",
        "Thử nghiệm A/B từng thành phần (tiêu đề email, CTA hỏi 15 phút trao đổi vs gửi tài liệu) và loại bỏ biến thể kém hiệu quả."
      ]
    }
  ],
  "rules": [
    "Tỷ lệ Bounce tối đa cho phép: <= 2% (nếu vượt 3% phải dừng chiến dịch để lọc lại danh sách email ngay lập tức).",
    "Công thức độ dài Cold Email chuẩn: Tiêu đề <= 5 từ, Nội dung <= 120 từ, tối đa 1 liên kết hoặc 0 liên kết ở email đầu tiên để tránh bộ lọc rác.",
    "Tỷ lệ chuyển đổi mục tiêu Outbound B2B: 100 tài khoản tiếp cận -> 15-20 phản hồi -> 5-8 cuộc gọi khám phá (Discovery Call) được đặt lịch."
  ],
  "pitfalls": [
    "Dùng tên miền chính của công ty để gửi Cold Email hàng loạt, dẫn đến rơi vào danh sách đen (Blacklist) và ảnh hưởng cả email giao dịch bình thường.",
    "Gửi cùng một nội dung quảng cáo dài 500 chữ đính kèm file PDF nặng ngay từ lần chạm đầu tiên.",
    "Bỏ cuộc sau 1-2 lần gửi không thấy trả lời, trong khi phần lớn phản hồi B2B đến từ điểm chạm thứ 4 đến thứ 7."
  ],
  "checklist": [
    "Lịch trình chuỗi tiếp cận đa kênh (Sequence Blueprint) 7-10 điểm chạm trong 21 ngày.",
    "Bộ mẫu 5 Cold Email, 3 tin nhắn LinkedIn và 1 kịch bản mở đầu Cold Call theo từng Persona.",
    "Checklist kiểm tra kỹ thuật tên miền (SPF, DKIM, DMARC) và tuân thủ chống tin nhắn/cuộc gọi rác.",
    "Bảng theo dõi hiệu quả chiến dịch (Open Rate, Reply Rate, Positive Reply, Meetings Booked)."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
