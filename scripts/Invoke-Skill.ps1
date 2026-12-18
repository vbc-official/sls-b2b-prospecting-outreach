<#
.SYNOPSIS
PowerShell runner for standalone skill repository sls-b2b-prospecting-outreach.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sls-b2b-prospecting-outreach'
)

$ErrorActionPreference = 'Stop'
$SkillId = '177'
$SkillSlug = 'sls-b2b-prospecting-outreach'
$RepoUrl = 'https://github.com/vbc-official/sls-b2b-prospecting-outreach.git'

$RequiredInputs = @(
    @{ Field = 'Danh sách tài khoản mục tiêu (Target Account List)'; Detail = 'Tên công ty, website, quy mô, chức danh người liên hệ, email công việc hoặc hồ sơ LinkedIn đã xác thực.' },
    @{ Field = 'Tài liệu ICP & Nỗi đau ngành'; Detail = '2-3 vấn đề cấp bách nhất mà chức danh mục tiêu đang gặp phải và kết quả định lượng sản phẩm mang lại.' },
    @{ Field = 'Bằng chứng xã hội (Social Proof)'; Detail = 'Case study cùng ngành, số liệu cải thiện cụ thể (ví dụ: giảm 30% chi phí, tiết kiệm 10 giờ/tuần) và tên khách hàng tham chiếu.' },
    @{ Field = 'Hạ tầng gửi & Kênh liên hệ'; Detail = 'Tên miền gửi email phụ (Secondary Domain) đã cấu hình SPF/DKIM/DMARC, tài khoản LinkedIn và đầu số Voice Brandname.' }
)
$Checklist = @(
    'Lịch trình chuỗi tiếp cận đa kênh (Sequence Blueprint) 7-10 điểm chạm trong 21 ngày.',
    'Bộ mẫu 5 Cold Email, 3 tin nhắn LinkedIn và 1 kịch bản mở đầu Cold Call theo từng Persona.',
    'Checklist kiểm tra kỹ thuật tên miền (SPF, DKIM, DMARC) và tuân thủ chống tin nhắn/cuộc gọi rác.',
    'Bảng theo dõi hiệu quả chiến dịch (Open Rate, Reply Rate, Positive Reply, Meetings Booked).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Chiến dịch tiếp cận khách hàng B2B lạnh đa kênh (Email, LinkedIn, Phone)'
            Category = 'Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
