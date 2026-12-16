<?php

declare(strict_types=1);

$accounts = [
    [
        "company" => "Company A",
        "industry" => "Technology",
        "owner" => "Alice Smith",
        "revenue" => 1000000,
        "created_at" => "2023-01-15",
        "location" => "New York",
        "about" => "Company A is a leading technology firm specializing in software development and IT consulting services. We are committed to delivering innovative solutions that drive business growth and efficiency."
    ],
    [
        "company" => "Company B",
        "industry" => "Finance",
        "owner" => "Bob Johnson",
        "revenue" => 2000000,
        "created_at" => "2023-02-20",
        "location" => "San Francisco",
        "about" => "Company B is a premier financial services firm offering comprehensive investment and advisory solutions. We strive to provide exceptional value and personalized service to our clients."
    ],
    [
        "company" => "Company C",
        "industry" => "Healthcare",
        "owner" => "Charlie Brown",
        "revenue" => 1500000,
        "created_at" => "2023-03-10",
        "location" => "Chicago",
        "about" => "Company C is a leading healthcare provider dedicated to delivering high-quality medical care and innovative treatments. We are committed to improving patient outcomes and enhancing the overall healthcare experience."
    ]
];

function createSlug(string $companyName): string
{
    $slug = strtolower(trim($companyName));
    $slug = str_replace(' ', '-', $slug);
    return trim($slug, '-');
}

function formatCompanyName(string $companyName): string
{
    return ucwords(strtolower(trim($companyName)));
}

function trimText(string $text, int $maxLength = 50): string
{
    if (strlen($text) > $maxLength) {
        return substr($text, 0, $maxLength) . '...';
    }
    return $text;
}

function searchCompany(array $accounts, string $searchTerm): array
{
    return array_values(array_filter(
        $accounts,
        static fn(array $account): bool => stripos($account['company'], $searchTerm) !== false
    ));
}

function formatOwnerName(string $ownerName): string
{
    return ucwords(strtolower(trim($ownerName)));
}

function groupAccountsByIndustry(array $accounts): array
{
    return array_reduce(
        $accounts,
        static function (array $groupedAccounts, array $account): array {
            $groupedAccounts[$account['industry']][] = $account;
            return $groupedAccounts;
        },
        []
    );
}

function getTopAccountsByRevenue(array $accounts, int $topN = 5): array
{
    usort($accounts, static fn(array $a, array $b): int => $b['revenue'] <=> $a['revenue']);
    return array_slice($accounts, 0, $topN);
}

function getAccountOwners(array $accounts): array
{
    return array_column($accounts, 'owner');
}

function calculateTotalRevenue(array $accounts): int
{
    return array_reduce(
        $accounts,
        static fn(int $total, array $account): int => $total + $account['revenue'],
        0
    );
}

function getHighrevenueAccounts(array $accounts, int $threshold = 1000000): array
{
    return array_values(array_filter(
        $accounts,
        static fn(array $account): bool => $account['revenue'] > $threshold
    ));
}

function getAccountAge(array $account, DateTimeImmutable $asOf): string
{
    $createdAt = new DateTimeImmutable($account['created_at']);
    $difference = $createdAt->diff($asOf);

    return $difference->y . " years and " . $difference->m . " months";
}

function getRenewalDate(array $account): DateTimeImmutable
{
    $createdAt = new DateTimeImmutable($account['created_at']);
    return $createdAt->modify('+1 year');
}

function getQuarter(DateTimeImmutable $date): int
{
    return (int) ceil((int) $date->format('n') / 3);
}

function isRenewalDue(array $account, DateTimeImmutable $asOf): bool
{
    return getRenewalDate($account) <= $asOf;
}

function getDaysUntilRenewal(array $account, DateTimeImmutable $asOf): int
{
    $renewalDate = getRenewalDate($account);
    $difference = $asOf->diff($renewalDate);

    return (int) $difference->format('%r%a');
}

$today = new DateTimeImmutable('today');

foreach ($accounts as $account) {
    echo createSlug($account['company']) . "\n";
    echo formatCompanyName($account['company']) . "\n";
    echo trimText($account['about']) . "\n";
    echo formatOwnerName($account['owner']) . "\n";
}

print_r(searchCompany($accounts, 'Company B'));
print_r(groupAccountsByIndustry($accounts));
print_r(getTopAccountsByRevenue($accounts));
print_r(getAccountOwners($accounts));
echo calculateTotalRevenue($accounts) . "\n";
print_r(getHighrevenueAccounts($accounts));

foreach ($accounts as $account) {
    echo $account['company'] . "\n";
    echo "Account age: " . getAccountAge($account, $today) . "\n";
    echo "Renewal date: " . getRenewalDate($account)->format('Y-m-d') . "\n";
    echo "Quarter: Q" . getQuarter(new DateTimeImmutable($account['created_at'])) . "\n";
    echo "Renewal due: " . (isRenewalDue($account, $today) ? 'Yes' : 'No') . "\n";
    echo "Days until renewal: " . getDaysUntilRenewal($account, $today) . "\n";
}

?>
