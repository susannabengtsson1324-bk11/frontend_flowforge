$ErrorActionPreference = "Stop"

$groups = [ordered]@{
  "src\components" = [ordered]@{
    "appbranding.jsx"="app-branding.jsx"; "authlayout.jsx"="auth-layout.jsx"
    "capitalstudio.jsx"="capital-studio.jsx"; "capitalstudioparts.jsx"="capital-studio-parts.jsx"
    "cashflowschedule.jsx"="cash-flow-schedule.jsx"; "cashflowtimeline.jsx"="cash-flow-timeline.jsx"
    "dashboardmenu.jsx"="dashboard-menu.jsx"; "datatable.jsx"="data-table.jsx"
    "errorboundary.jsx"="error-boundary.jsx"; "futurevaluecard.jsx"="future-value-card.jsx"
    "goldcurrencystrip.jsx"="gold-currency-strip.jsx"; "googleicon.jsx"="google-icon.jsx"
    "heroheader.jsx"="hero-header.jsx"; "investmentallocation.jsx"="investment-allocation.jsx"
    "loanamortizationchart.jsx"="loan-amortization-chart.jsx"; "loanbalancetab.jsx"="loan-balance-tab.jsx"
    "loanspotlight.jsx"="loan-spotlight.jsx"; "loanworkbench.jsx"="loan-workbench.jsx"
    "locationdialog.jsx"="location-dialog.jsx"; "newscenariodialog.jsx"="new-scenario-dialog.jsx"
    "npvalertstrip.jsx"="npv-alert-strip.jsx"; "parameterconsole.jsx"="parameter-console.jsx"
    "presentvaluecomparecard.jsx"="present-value-compare-card.jsx"; "requestbuilder.jsx"="request-builder.jsx"
    "savingsplancard.jsx"="savings-plan-card.jsx"; "scenariosummary.jsx"="scenario-summary.jsx"
    "scrolltotop.jsx"="scroll-to-top.jsx"; "sectionfallback.jsx"="section-fallback.jsx"
    "sidebarcalendar.jsx"="sidebar-calendar.jsx"; "sidebarchrome.jsx"="sidebar-chrome.jsx"
    "sidebarsection.jsx"="sidebar-section.jsx"; "spreadsheetgrid.jsx"="spreadsheet-grid.jsx"
    "utilityrail.jsx"="utility-rail.jsx"; "valuationmatrix.jsx"="valuation-matrix.jsx"
    "withdrawalcostcard.jsx"="withdrawal-cost-card.jsx"
  }
  "src\components\ui" = [ordered]@{
    "alertbox.jsx"="alert-box.jsx"; "aspectratio.jsx"="aspect-ratio.jsx"; "calender.jsx"="calendar.jsx"
    "context-menue.jsx"="context-menu.jsx"; "examplepanel.jsx"="example-panel.jsx"
    "radiogroup.jsx"="radio-group.jsx"; "scrollarea.jsx"="scroll-area.jsx"; "togglegroup.jsx"="toggle-group.jsx"
  }
  "src\pages" = [ordered]@{
    "forgotpassword.jsx"="forgot-password.jsx"; "pagenotfound.jsx"="page-not-found.jsx"
    "resetpassword.jsx"="reset-password.jsx"
  }
  "src\assets" = [ordered]@{
    "flowforgewordmark.svg"="flowforge-wordmark.svg"; "logotyp-2.svg"="logotype-2.svg"
  }
  "src\lib" = [ordered]@{
    "auth password.test.js"="auth-password.test.js"; "authreturnto.test.js"="auth-return-to.test.js"
    "authsession.test.js"="auth-session.test.js"; "currency formatter.test.js"="currency-formatter.test.js"
    "excelexports.test.js"="excel-exports.test.js"; "finance shared.test.js"="finance-shared.test.js"
    "geo locale.test.js"="geo-locale.test.js"; "loan presets.test.js"="loan-presets.test.js"
    "loan spotlight data.test.js"="loan-spotlight-data.test.js"; "scenario notes.test.js"="scenario-notes.test.js"
  }
}

git config core.ignorecase false

if (Get-ChildItem src\components -Directory | Where-Object { $_.Name -ceq "UI" }) {
  Rename-Item -LiteralPath "src\components\UI" -NewName "ui-tmp"
  Rename-Item -LiteralPath "src\components\ui-tmp" -NewName "ui"
}

foreach ($folder in $groups.Keys) {
  foreach ($old in $groups[$folder].Keys) {
    if (Test-Path -LiteralPath "$folder\$old") {
      Rename-Item -LiteralPath "$folder\$old" -NewName $groups[$folder][$old]
    }
  }
}

$imports = [ordered]@{ "App.jsx" = "app.jsx"; "login.jsx" = "login.jsx"; "register.jsx" = "register.jsx" }
foreach ($folder in $groups.Keys) {
  foreach ($old in $groups[$folder].Keys) {
    if ($old -notlike "*.test.js") { $imports[$old] = $groups[$folder][$old] }
  }
}
$utf8 = New-Object System.Text.UTF8Encoding($false)

Get-ChildItem src -Recurse -File -Include *.js,*.jsx,*.css | ForEach-Object {
  $text = [IO.File]::ReadAllText($_.FullName)
  $new  = $text -replace '/UI/', '/ui/'
  foreach ($old in $imports.Keys) {
    $new = $new -replace "(?<=/)$([regex]::Escape($old))", $imports[$old]
  }
  if ($new -ne $text) { [IO.File]::WriteAllText($_.FullName, $new, $utf8) }
}

