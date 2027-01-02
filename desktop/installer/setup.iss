; EXE front-end for the existing R22 installer, not a second installation engine.
; Five languages (R124, Build 5.2): English first (default), Vietnamese, Simplified Chinese, Japanese and Arabic; the language
; names equal the app's locale ids, because the picked language is passed
; to install.ps1 (-Lang), which also makes it the app's first language when the app has none saved yet.
#ifndef AppVersion
  #error AppVersion must be supplied by the packaging script
#endif
#ifndef StageDir
  #error StageDir must be supplied by the packaging script
#endif
#ifndef OutputPath
  #error OutputPath must be supplied by the packaging script
#endif

[Setup]
AppId=MuseStudioSetup
AppName=Muse4AI
AppVersion={#AppVersion}
AppPublisher=Andrew Babo
AppCopyright=© 2026 Andrew Babo
DefaultDirName={localappdata}\Programs\Muse4AI
CreateAppDir=no
Uninstallable=no
PrivilegesRequired=lowest
DisableDirPage=yes
DisableProgramGroupPage=yes
OutputDir={#OutputPath}
OutputBaseFilename=Muse4AI-{#AppVersion}-Setup-win-x64
SetupIconFile=..\resources\icon.ico
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
WizardImageFile=wizard-100.bmp,wizard-150.bmp,wizard-200.bmp
WizardSmallImageFile=wizard-small-100.bmp,wizard-small-200.bmp
WizardImageStretch=no
ArchitecturesAllowed=x64compatible
MinVersion=10.0
ShowLanguageDialog=yes
LanguageDetectionMethod=uilanguage
UsePreviousLanguage=no

[Languages]
Name: "en"; MessagesFile: "compiler:Default.isl"; InfoBeforeFile: "setup-notice-en.txt"
Name: "vi"; MessagesFile: "Vietnamese.isl"; InfoBeforeFile: "setup-notice.txt"
; Default.isl first: a message a translation lacks falls back to English instead of failing the build.
Name: "zh"; MessagesFile: "compiler:Default.isl,ChineseSimplified.isl"; InfoBeforeFile: "setup-notice-zh.txt"
Name: "ja"; MessagesFile: "compiler:Default.isl,compiler:Languages\Japanese.isl"; InfoBeforeFile: "setup-notice-ja.txt"
Name: "ar"; MessagesFile: "compiler:Default.isl,compiler:Languages\Arabic.isl"; InfoBeforeFile: "setup-notice-ar.txt"

[Messages]
; Inno strips bidi controls from message text; apply the embedding to the caption after message formatting.
ar.NameAppVersion=%1 الإصدار %2

[CustomMessages]
en.Working=Setting up Muse4AI… your library and settings stay safe.
vi.Working=Đang chuẩn bị Muse4AI… thư viện và cài đặt của bạn được giữ nguyên.
zh.Working=正在准备 Muse4AI… 你的素材库和设置都会保留。
ja.Working=Muse4AIを準備しています… ライブラリと設定はそのまま残ります。
ar.Working=جارٍ تجهيز Muse4AI… مكتبتك وإعداداتك في أمان.
en.Closing=Checking for a running Muse4AI…
vi.Closing=Đang kiểm tra Muse4AI đang chạy…
zh.Closing=正在检查运行中的 Muse4AI…
ja.Closing=実行中のMuse4AIを確認しています…
ar.Closing=جارٍ التحقق من تشغيل Muse4AI…
en.Verifying=Verifying the installation package…
vi.Verifying=Đang kiểm tra gói cài đặt…
zh.Verifying=正在校验安装包…
ja.Verifying=インストールパッケージを検証しています…
ar.Verifying=جارٍ التحقق من حزمة التثبيت…
en.Extracting=Extracting application files…
vi.Extracting=Đang giải nén tệp ứng dụng…
zh.Extracting=正在解压应用文件…
ja.Extracting=アプリのファイルを展開しています…
ar.Extracting=جارٍ استخراج ملفات التطبيق…
en.Shortcuts=Creating shortcuts…
vi.Shortcuts=Đang tạo lối tắt…
zh.Shortcuts=正在创建快捷方式…
ja.Shortcuts=ショートカットを作成しています…
ar.Shortcuts=جارٍ إنشاء الاختصارات…
en.Finalizing=Finishing installation…
vi.Finalizing=Đang hoàn tất cài đặt…
zh.Finalizing=正在完成安装…
ja.Finalizing=インストールを完了しています…
ar.Finalizing=جارٍ إكمال التثبيت…
en.LaunchApp=Open Muse4AI
vi.LaunchApp=Mở Muse4AI
zh.LaunchApp=打开 Muse4AI
ja.LaunchApp=Muse4AIを開く
ar.LaunchApp=فتح Muse4AI
en.NoPowerShell=Could not start PowerShell to install Muse4AI.
vi.NoPowerShell=Không mở được PowerShell để cài Muse4AI.
zh.NoPowerShell=无法启动 PowerShell 来安装 Muse4AI。
ja.NoPowerShell=Muse4AIをインストールするためのPowerShellを起動できませんでした。
ar.NoPowerShell=تعذّر تشغيل PowerShell لتثبيت Muse4AI.
en.InstallFailed=Installation did not complete. Quit Muse4AI and try again; if it still fails, use the ZIP package to see the details. Your data and library are kept.
vi.InstallFailed=Cài đặt không thành công. Hãy thoát Muse4AI và thử lại; nếu vẫn lỗi, dùng gói ZIP để xem chi tiết. Dữ liệu và thư viện được giữ nguyên.
zh.InstallFailed=安装未完成。请退出 Muse4AI 后重试；如果仍然失败，请使用 ZIP 包查看详细信息。你的数据和素材库都已保留。
ja.InstallFailed=インストールを完了できませんでした。Muse4AIを終了してからもう一度お試しください。それでも失敗する場合は、ZIPパッケージで詳細を確認してください。データとライブラリはそのまま残っています。
ar.InstallFailed=لم يكتمل التثبيت. أنهِ Muse4AI وحاول مرة أخرى؛ وإذا استمر الفشل، فاستخدم حزمة ZIP لعرض التفاصيل. بياناتك ومكتبتك محفوظة.

en.DataKept=Your data and library are kept.
vi.DataKept=Dữ liệu và thư viện của bạn được giữ nguyên.
zh.DataKept=你的数据和素材库都已保留。
ja.DataKept=データとライブラリはそのまま残っています。
ar.DataKept=بياناتك ومكتبتك محفوظة.

[Files]
; Let Inno unpack the payload with its native progress UI before the shared installer runs.
Source: "{#StageDir}\*"; Excludes: "version.txt"; DestDir: "{tmp}"; Flags: ignoreversion deleteafterinstall
; Run after every payload file is available; ApplicationInstalled gates completion and [Run] on success.
Source: "{#StageDir}\version.txt"; DestDir: "{tmp}"; Flags: ignoreversion deleteafterinstall; AfterInstall: InstallApplication

[Run]
Filename: "{code:AppExe}"; Description: "{cm:LaunchApp}"; Flags: postinstall nowait skipifsilent; Check: ApplicationReady
; Build 3.3 AC-UPD-06: the app's "Cài và mở lại" runs setup with /SILENT /RELAUNCH=1 — reopen the new version afterwards.
Filename: "{code:AppExe}"; Flags: nowait; Check: ShouldRelaunch

[Code]
var
  ApplicationInstalled: Boolean;

function ApplicationReady(): Boolean;
begin
  Result := ApplicationInstalled;
end;

function GetCustomSetupExitCode(): Integer;
begin
  if ApplicationInstalled then Result := 0 else Result := 1;
end;

function ShouldSkipPage(PageID: Integer): Boolean;
begin
  Result := (PageID = wpFinished) and not ApplicationInstalled;
end;

{ Build 3.3: /INSTALLROOT=<folder> installs where the running app lives (the in-app update passes it); default is the
  standard per-user folder. Never a quote inside: the value is passed on to install.ps1 inside quotes. }
function InstallRootDir(): String;
begin
  Result := ExpandConstant('{param:INSTALLROOT|}');
  if Result = '' then Result := ExpandConstant('{localappdata}\Programs\Muse4AI');
end;

function AppExe(Param: String): String;
begin
  Result := InstallRootDir() + '\app-{#AppVersion}\Muse4AI.exe';
end;

function ShouldRelaunch(): Boolean;
begin
  Result := ApplicationInstalled and WizardSilent() and (ExpandConstant('{param:RELAUNCH|0}') = '1');
end;

procedure InitializeWizard();
begin
  if ActiveLanguage = 'ar' then
    WizardForm.Caption := 'تثبيت - Muse4AI ' + #$202A + '{#AppVersion}' + #$202C;
end;

procedure InstallProgress(const S: String; const Error, FirstLine: Boolean);
var
  Stage, Value, Caption: String;
  Separator, Percent: Integer;
begin
  if Error or (Copy(S, 1, 17) <> 'MUSE4AI_PROGRESS|') then Exit;
  Stage := Copy(S, 18, Length(S));
  Separator := Pos('|', Stage);
  if Separator = 0 then Exit;
  Value := Copy(Stage, Separator + 1, Length(Stage));
  Stage := Copy(Stage, 1, Separator - 1);
  if Stage = 'closing' then Caption := CustomMessage('Closing')
  else if Stage = 'verify' then Caption := CustomMessage('Verifying')
  else if Stage = 'extract' then Caption := CustomMessage('Extracting')
  else if Stage = 'shortcuts' then Caption := CustomMessage('Shortcuts')
  else if Stage = 'finalize' then Caption := CustomMessage('Finalizing')
  else Exit;
  Percent := StrToIntDef(Value, -1);
  if (Stage = 'extract') and (Percent >= 0) and (Percent <= 100) then
  begin
    WizardForm.ProgressGauge.Style := npbstNormal;
    WizardForm.ProgressGauge.Max := 100;
    WizardForm.ProgressGauge.Position := Percent;
    Caption := Caption + ' ' + IntToStr(Percent) + '%';
  end
  else
    WizardForm.ProgressGauge.Style := npbstMarquee;
  WizardForm.StatusLabel.Caption := Caption;
  WizardForm.StatusLabel.Update;
  WizardForm.ProgressGauge.Update;
  Log(S);
end;

procedure InstallApplication();
var
  ExitCode: Integer;
  Args, ResultFile, Reason, Root: String;
  Lines: TArrayOfString;
  I: Integer;
begin
  WizardForm.StatusLabel.Caption := CustomMessage('Working');
  WizardForm.FilenameLabel.Caption := '';
  WizardForm.ProgressGauge.Style := npbstMarquee;
  ResultFile := ExpandConstant('{tmp}\result.txt');
  Args := '-NoProfile -NonInteractive -WindowStyle Hidden -ExecutionPolicy Bypass -File "' + ExpandConstant('{tmp}\install.ps1') + '" -NoLaunch -CloseRunning -ReportProgress -ResultFile "' + ResultFile + '" -Lang ' + ActiveLanguage;
  Root := ExpandConstant('{param:INSTALLROOT|}');
  if Root <> '' then
  begin
    if Pos('"', Root) > 0 then RaiseException(CustomMessage('InstallFailed'));
    Args := Args + ' -InstallRoot "' + Root + '"';
  end;
  if not ExecAndLogOutput(ExpandConstant('{sys}\WindowsPowerShell\v1.0\powershell.exe'), Args,
    ExpandConstant('{tmp}'), SW_HIDE, ewWaitUntilTerminated, ExitCode, @InstallProgress) then
    RaiseException(CustomMessage('NoPowerShell'));
  if ExitCode <> 0 then
  begin
    Reason := '';
    if LoadStringsFromFile(ResultFile, Lines) then
      for I := 0 to GetArrayLength(Lines) - 1 do
        if Trim(Lines[I]) <> '' then Reason := Reason + Trim(Lines[I]) + #13#10;
    if Reason <> '' then
      RaiseException(Reason + #13#10 + CustomMessage('DataKept'))
    else
      RaiseException(CustomMessage('InstallFailed'));
  end;
  ApplicationInstalled := True;
  WizardForm.ProgressGauge.Style := npbstNormal;
  WizardForm.ProgressGauge.Position := WizardForm.ProgressGauge.Max;
end;
