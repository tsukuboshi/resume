## 基本情報

### プロフィール

|項目|値|
|---|---|
|ハンドルネーム|つくぼし|
|最終学歴|早稲田大学 商学部卒|
|主要職種|クラウドインフラエンジニア|

### アカウント

- [DevelopersIO](https://dev.classmethod.jp/author/tsukuboshi)
- [Zenn](https://zenn.dev/tsukuboshi)
- [Github](https://github.com/tsukuboshi)
- [SpeakerDeck](https://speakerdeck.com/tsukuboshi)
- [X](https://x.com/tsukuboshi0755)

## 業務スキル

### クラウドインフラ設計

```txt
クラウドインフラの設計を専門としており、特にAWS のアーキテクチャ設計・構築が一番得意です。  
モノリシック、マイクロサービス、静的ウェブサイトホスティング、CICD パイプライン、マルチアカウント、イベント駆動といった様々なパターンの設計・構築経験があります。  
AWS アーキテクチャを構築するにあたり、CloudFormation、Terraform、CDK といった IaC の開発経験も多数あります。  
```

### 生成AIの専門知識

```txt
LLMが流行し始めた頃から生成 AI、RAG、及び AI エージェントの分野に特化し、様々な情報を発信してきました。  
生成 AI を活用したチャットボットアプリの自社開発や導入支援に携わった経験があります。
さらに、生成 AI インフラに特化した社内チームのリーダーを務めていたり、生成 AI コンピテンシーの取得に貢献した経験もあります。  
```

### サーバレス開発

```txt
インフラ側のみならずアプリ側の問題にも幅広く対応できるエンジニアになりたいという思いから、サーバレスのアプリケーション開発経験も積極的に積んできました。  
アーキテクチャとしては、主に Lambda や ECS Fargate、Cloud Run 上でのサーバレスアプリケーションを設計・開発してきています。  
言語としては主に Python 及び TypeScript を使用したバックエンド開発経験があります。    
```

### プロジェクトマネジメント

```txt
プロジェクトマネージャーを務めることが多く、チームマネジメント及び顧客折衝の経験が豊富です。  
小規模チームで(3 - 5 人程度)でリーダーを務めた事が多数あります。  
プロジェクトを成功に導くため、メンバーのモチベーション向上や業務効率化に繋がるような仕組みづくりを大切にしています。  
```

### アウトプット活動

```txt
多くの方と技術の面白さを語り合いたい思いから、ブログ執筆や勉強会登壇、個人開発等のアウトプット活動に積極的に取り組んできました。   
DevelopersIO、Zennなどで100本以上の技術記事を執筆すると共に、技術雑誌への寄稿実績もあり、AWSや生成AIを中心に発信しています。
またJAWS-UGを主とした勉強会への登壇も20回以上実施しており、様々な形態での発信を心がけています。  
```

## 技術スキル

実業務で使用した技術のみ列挙します。

### AWS

`IAM` `VPC` `ELB(ALB・NLB)` `EC2` `EFS` `RDS(MySQL・Aurora)` `ElastiCache(Redis)` `S3` `CloudFront` `Route 53` `ACM` `WAF` `ECS(Fargate)` `App Runner` `ECR` `API Gateway` `Lambda(Node.js・Python)` `DynamoDB` `Step Functions` `CodeCommit` `CodeBuild` `CodeDeploy` `CodePipeline` `SQS` `SNS` `Data Firehose` `EventBridge` `CloudWatch (Alarm・Logs)` `Security Hub` `GuardDuty` `Control Tower` `Organizations` `Identity Center` `Service Catalog` `DevOps Guru` `Bedrock` `Kendra` `OpenSearch Serverless` `Secrets Manager` `IAM Access Analyzer` `IPAM` `RAM` `Bedrock AgentCore` `CodeConnections`

### Google Cloud

`Cloud Run` `Alloy DB`

### IaC

`Terraform` `CloudFormation` `SAM` `CDK`

### OS

`Linux` `Windows`

### Programming Language / Framework

`Python` `TypeScript` `Node.js` `Fastify` `Prisma` `FastAPI` `Next.js` `MCP`

### SaaS

`GitHub` `GitHub Actions` `Microsoft Entra ID` `Microsoft Teams` `Langfuse`

### AI コーディング

`Claude Code`

## 保有称号

### 表彰

|表彰名|対象年度|
|---|---|
|Japan AWS Top Engineer|2024/2025|
|AWS Community Builder|2024/2025|

### 資格

|資格名|取得日|
|---|---|
|AWS DOP|2023/6/15|
|AWS SAP|2022/8/3|
|LPIC-2|2021/6/28|
|ORACLE MASTER Silver Oracle Database 12c|2021/3/29|
|基本情報 技術者試験|2019/11/20|

## 経歴

### クラスメソッド株式会社(正社員：2025/11 - 現在)

#### 基幹システム刷新に向けたAI駆動開発・CI/CD基盤のPoC支援 (2026/10 - 現在)

**概要**：基幹システムの刷新を控えた顧客に対し、ソースコードと推論を国内・閉域に留めたAI駆動開発環境と、コンテナアプリのCI/CD環境の実現性を確かめるPoCを設計・支援

**役割**：アーキテクト(3名チーム)

**業務内容**

1. 開発見積もりの前に構成の実現性を確かめるため、初回ヒアリングから課題をGit移行/コンテナ化/CI/CD運用/ログ出力の4点に整理し、開発環境とCI/CD環境の2構成のAWS構成図を提案して、PoC構築の受注を実現
2. ソースコードとデータを社外に出さないため、仮想デスクトップ上のClaude CodeからVPCエンドポイント経由で別アカウントのBedrockを国内推論に限定して呼び出す構成を設計し、閉域でのAI駆動開発環境を実現
3. コンテナとCI/CDの経験が少ない開発体制でも運用できるよう、GitHubからCodePipeline/CodeBuildと手動承認を経てECSへBlue/Greenデプロイする構成と3社の責任分担を定義し、チームでpushからデプロイまでの通し動作を実現
4. AI利用の統制とコストを保つため、コスト試算のレビューで不要なVPCエンドポイントを削減すると共に、Bedrock経由と直接契約の併用案に対して呼び出し経路のBedrock一本化を提言し、顧客の合意を獲得

**使用技術**

- AWS サービス：`Bedrock` `VPC` `IAM` `ECS(Fargate)` `ECR` `ELB(ALB)` `CodePipeline` `CodeBuild` `CodeConnections` `Secrets Manager`
- AIコーディング：`Claude Code`
- SaaS：`GitHub`

#### 社内文書助言 生成AIエージェント開発 (2026/9 - 現在)

**概要**：品質保証部門の判断・レビュー・相談対応を、社内文書と社外規制文書を根拠に助言する生成AIエージェントを、既存の横断検索アプリのモードとして設計・開発

**役割**：プロジェクトマネージャー(3名チーム)/バックエンドエンジニア/インフラエンジニア

**業務内容**

1. 組織統合を控えた品質保証部門の知識格差を埋めるため、既存の横断検索基盤にモード切替で助言エージェントを載せる方式を要件定義・基本設計し、検索と回答生成の処理を共通化して、インフラと画面を新設せずMVPを検証環境に提供
2. 社外の規制文書も根拠にするため、顧客のMCPハブをIAM SigV4認証で呼び出して社内文書と並列に検索する機能を実装し、社外へ送る値を検証済みキーワードに限定して、秘密情報を保持しない連携を実現
3. 添付文書を根拠に助言するため、PDF/Word/Excelのテキスト抽出とスキャンPDFのOCRを実装し、応答時間と利用料を抑えるためサーバに保存せず質問ごとに受け取る方式を顧客に提案して再設計
4. PMとして週次定例・工数計画・Issue単位の課題管理を主導し、Good率を指標とするオフライン/オンライン2段階の回答精度評価計画を策定して、リリース判定までの道筋を顧客に提示

**使用技術**

- AWS サービス：`ELB(ALB)` `ECS(Fargate)` `DynamoDB` `OpenSearch Serverless` `Bedrock` `Bedrock AgentCore` `S3`
- 言語・フレームワーク：`Python` `FastAPI` `MCP`
- IaC：`Terraform`
- AIコーディング：`Claude Code`
- SaaS：`GitHub` `GitHub Actions` `Langfuse`

#### 社内文書横断検索 生成AIエージェント運用改善 (2026/9 - 現在)

**概要**：本番公開した社内文書横断検索の生成AIエージェントアプリについて、検索基盤のコスト削減、検索精度の改善、保守性の向上を継続的に実施

**役割**：バックエンドエンジニア/インフラエンジニア(3名チーム)

**業務内容**

1. 検索基盤の利用料を下げるため、OpenSearch Serverlessの新方式への切り替えを3環境で順に行い、平日日中のみ検索容量を確保するスケジュールと起動時の事前検索を実装して、朝の応答遅延を抑えつつ大幅な利用料削減の見込みを確保
2. 検索精度を上げるため、使われていなかったベクトル検索の修正、ドメイン知識の関係性をたどる2段階検索、自部門と全社共通の2系統検索を実装し、権限のある文書が結果から漏れる不具合を解消
3. AI駆動開発でも品質を保つため、バックエンドをオニオンアーキテクチャへ移行して依存ルールをテストで固定し、ast-grepの独自ルール、プロパティベーステスト、ミューテーションテストをCIに導入して、カバレッジ95%を維持
4. デプロイの安全性と速度を高めるため、terraform planとapplyのIAMロール分離やGitHub Actionsの権限最小化を行うと共に、ECSへのデプロイを4分19秒から3分6秒に短縮

**使用技術**

- AWS サービス：`ELB(ALB)` `ECS(Fargate)` `ECR` `DynamoDB` `OpenSearch Serverless` `Bedrock` `EventBridge` `S3` `CloudWatch (Alarm・Logs)`
- 言語・フレームワーク：`Python` `FastAPI`
- IaC：`Terraform`
- AIコーディング：`Claude Code`
- SaaS：`GitHub` `GitHub Actions` `Langfuse`

#### AI駆動開発組織の開発生産性アセスメント支援 (2026/9 - 現在)

**概要**：AI活用が進んでいるWebサービス開発組織(エンジニア約20名)に対し、開発スピードが上がらない要因を既存の記録から数値で分解し、改善提案とロードマップをまとめる現状評価を支援

**役割**：AI駆動開発コンサルタント(技術担当1名)

**業務内容**

1. 効果の出る支援にするため、事前調査でAIが既に活用されていることを確認し、開発ハーネスの構築から既存記録の分析による要因分解へ提案方針を切り替えて、提案書を作成し受注
2. 開発スピード低下の要因が感覚でしか語られていなかったため、AI会話ログ20名分(約1万発話)とPull Request 214本をPythonで集計し、レビュー待ちではなく要件が確定するまでの区間に時間がかかっていることを数値で特定
3. AI活用の個人差を埋めるため、速く進める開発者のClaude Codeの使い方をログから抽出してスキルにまとめると共に、要件ID/受け入れ条件/決定記録の参照切れをGitHub Actionsで検査するサンプルリポジトリを実装し、改善案を動く形で提示
4. 投資先を判断できるようにするため、4領域の現在地と改善提案8件を影響度・即効性で優先順位付けし、3か月のロードマップを含む現状評価レポートを作成して開発リーダー層に提示

**使用技術**

- 言語・フレームワーク：`Python`
- AIコーディング：`Claude Code`
- SaaS：`GitHub` `GitHub Actions`

#### AI駆動開発ハーネス整備支援 (2026/5 - 2026/8)

**概要**：開発専任要員を持たずにPHP/WordPress製の商材サイト群をNext.jsへ移行する顧客に対し、Claude Codeを中核とした開発ハーネスの整備を伴走支援

**役割**：プロジェクトリード(2名チーム)/AI駆動開発コンサルタント

**業務内容**

1. 数十サイトを早期に移行したい顧客の要望に対し、AIにテストを書かせても正しさを判断する基準がなければ品質を保証できないと提言し、1サイトを題材に要件定義書・テスト・CIを備えた開発ハーネスを整える伴走支援として提案書を作成し受注
2. 開発専任要員がいないチームでもNext.js(TypeScript)への移行を同じ品質基準で進められるよう、Claude Code開発スターターと、現行PHPの正解データとの突合や型チェック/Lint/テストを備えたフォーム移行用スキルをチームで整備し、自身はiron-sessionによるCookie暗号化の採用や移行範囲などの設計方針を判断
3. 既存システムの要件調査で工数消費が想定を上回ったため6月中旬に顧客へ警告し、継続案の提示、月別の予定・実績管理への作り直し、顧客の月次予算に合わせた稼働の一時停止・再開を調整した上で、成果物の引き渡しまで完遂
4. サプライチェーン攻撃や誤操作を防ぐため、GitHub Rulesetsによるブランチ保護、ActionsのSHA固定、Dependabot、pre-commit(gitleaks)の推奨設定を文書化してレクチャーすると共に、Vercelの運用設計をAWSの類似機能に置き換えて技術レビュー

**使用技術**

- 言語・フレームワーク：`TypeScript` `Next.js`
- AIコーディング：`Claude Code`
- SaaS：`GitHub` `GitHub Actions`

#### AI駆動開発技術支援・Webアプリ開発環境構築支援 (2026/3 - 2026/8)

**概要**：iPaaSからPythonのスクラッチWebアプリへ移行して内製化を進める顧客に対し、Claude Codeを安全に使うための開発基盤と、ECS上のコンテナアプリのCI/CDをモブプログラミング形式で支援

**役割**：AI駆動開発エンジニア/インフラエンジニア(2名チーム)

**業務内容**

1. チームで安全にAI駆動開発を始めたい顧客に対し、リポジトリ単位の権限設定とDev Containerによる隔離を軸に予算別の2プランを設計し、AI駆動開発技術支援の提案書を単独で作成し受注
2. 機密ファイルの読み取りや`terraform apply`を禁止する権限設定、rules、Skills、hooks、セキュリティガイドを備えたClaude Code開発基盤を顧客リポジトリに導入し、Windowsネイティブでは隔離環境が使えない制約を調査してWSL2とDev Containerの構成を提案
3. アクセスキーを使わずにデプロイを自動化するため、GitHub ActionsのOIDC連携、Terraformのplan/apply、ecspressoによるECSデプロイを、インフラとアプリの順序を守る再利用可能ワークフローとして実装し、ブランチ保護やActionsのSHA固定と合わせて手順書にまとめ、モブプログラミングの講師としてレクチャー
4. 導入後も安全に運用できるよう、顧客の指摘を受けてOIDC信頼ポリシーをブランチ単位に制限し`iam:PassRole`に渡し先サービスの条件を追加して最小権限化すると共に、固定されていたイメージタグを環境変数参照に置き換え、認証エラーなどの原因切り分けで顧客の自走を支援

**使用技術**

- AWS サービス：`IAM` `ECR` `ECS(Fargate)`
- IaC・デプロイ：`Terraform` `ecspresso` `Docker` `Dev Containers`
- AIコーディング：`Claude Code`
- SaaS：`GitHub` `GitHub Actions`

#### 社内文書横断検索 生成AIエージェント開発 (2026/1 - 2026/8)

**概要**：SharePoint Online/Box/Veeva Vaultに分散した社内文書を横断検索し回答を生成する、生成AIエージェントアプリのバックエンド/インフラを設計・開発

**役割**：プロジェクトマネージャー(2〜3名チーム)/バックエンドエンジニア/インフラエンジニア

**業務内容**

1. PMとして見積からキックオフ、週次の顧客定例、工数管理までを主導し、PoCとの差分を反映して要件定義書を改訂した上で、エージェント機能の統合を優先して本番公開時期を見直し、旧アプリとの並行稼働を提案して本番公開を完遂
2. PoCで検証されたエージェント機能を本番に載せるため、質問分析、ツール選択、検索と結果評価の反復、回答生成から成る実行エンジンをフレームワークに依存せずBedrockのConverse APIで実装し、計画検索/用語集/Excel構造化データ検索/長文精読の各ツールを統合
3. 検索精度を柔軟に調整するためOpenSearch Serverlessへの直接クエリに切り替え、FastAPIでストリーミング応答とEntra IDによる部署・ユーザー単位の認可を実装すると共に、他部署文書の引用混入障害をログ追跡で原因特定して修正し、Open Redirect脆弱性も自ら発見して修正
4. 長期的な保守性を確保するため、ruffにセキュリティ・型注釈のルールを段階的に導入して`Any`型を禁止し、約400件のテストをCIに組み込むと共に、トレースID付きの構造化ログとLangfuseによりLLM呼び出しを追跡可能に
5. 運用負荷とコストを抑えるため、Terraform/GitHub Actions/ecspressoで3環境のCI/CDを構築し、業務時間帯のみのECS起動やセッションのDynamoDB外部化によるスケールアウトを整備した上で、デプロイレクチャーと開発ガイドにより顧客の内製化を支援

**使用技術**

- AWS サービス：`ELB(ALB)` `ECS(Fargate)` `ECR` `DynamoDB` `OpenSearch Serverless` `Bedrock` `S3` `Secrets Manager` `CloudWatch (Alarm・Logs)`
- 言語・フレームワーク：`Python` `FastAPI`
- IaC：`Terraform`
- AIコーディング：`Claude Code`
- SaaS：`GitHub` `GitHub Actions` `Microsoft Entra ID` `Langfuse`

#### 社内向け汎用生成AIアプリ基盤の開発伴走支援 (2025/12 - 2026/6)

**概要**：顧客が内製する社内向け生成AIアプリ群(Difyをバックエンドとし、ECS上でフロントエンド/APIを稼働)に対し、インフラ構成の再設計と運用改善を伴走支援

**役割**：インフラエンジニア(2〜4名チーム)

**業務内容**

1. CDKと手動設定が混在して変更のたびにデプロイが詰まっていたため、構成を棚卸しして変更を3段階に分けた改善計画を起案し、開発環境は自社主導、本番環境は顧客主導で立ち会う運用を提案して、段階的な反映を実現
2. アプリ追加によるメモリ逼迫とルーティングの不整合を解消するため、CDKでEC2の増強とALBリスナールールの整理を実装し、ルールのバックアップと復旧手順を用意した上で開発環境、本番環境の順に反映
3. デプロイが完了しない障害に対し、ローリング更新時の新旧タスク同時起動によるメモリ超過を原因と特定してECSのデプロイ設定を見直すと共に、Difyサーバーのディスク溢れによる起動障害をEBS拡張で復旧
4. Fargate化とBlue/Greenデプロイを開発環境で検証した結果、IaC管理外リソースによる事故の恐れを確認したため、CDKを凍結してTerraform移行へ一本化する方針を決定し、GitHub Actions用のplan/applyロールを3環境に整備

**使用技術**

- AWS サービス：`IAM` `ELB(ALB)` `EC2` `ECS(EC2・Fargate)` `ECR` `S3` `CloudWatch (Alarm・Logs)`
- IaC：`CDK` `Terraform`
- AIコーディング：`Claude Code`
- SaaS：`GitHub` `GitHub Actions` `Microsoft Entra ID`

#### AWS Organizations利用支援 (2025/11 - 2026/1)

**概要**：AWS Organizationsの導入を進める顧客に対し、組織外アカウントを含むセキュリティ検出結果の集約・通知と、IPアドレス管理の一元化を設計・構築

**役割**：インフラエンジニア

**業務内容**

1. 組織に未加入の既存アカウントが残る過渡期でも検出結果を一元管理するため、Security Hubの組織統合と招待方式が併用できることを公式ドキュメントと実機検証で確認し、顧客との合同作業で集約を実現
2. 運用負荷を増やさないため、Lambdaを使わずEventBridgeのAPI DestinationからMicrosoft Teamsへ通知する構成を設計し、Security Hub/GuardDuty/IAM Access Analyzerの検出結果をTerraformで通知基盤として実装
3. VPCのアドレス重複を防ぐため、IPAMでリージョン・環境別の3階層プールを設計し、RAMによる組織全体への共有までをTerraformで構築
4. 限られた残工数で完了させるため、通知先のアカウント別振り分けやIPAM監視を範囲外とする判断を顧客と合意し、CloudShellでのデプロイ手順を整備して顧客と合同でデプロイ

**使用技術**

- AWS サービス：`Organizations` `Control Tower` `Security Hub` `GuardDuty` `IAM Access Analyzer` `EventBridge` `IPAM` `RAM` `S3`
- IaC：`Terraform`
- SaaS：`GitHub` `Microsoft Teams`

### 株式会社ゼスト(業務委託：2025/3 -2025/6、正社員：2025/7 - 2025/8)

#### 業務要約

**役割**：バックエンドエンジニア

**プロジェクト一覧**

- 介護事業者向けZEST SCHEDULE開発
- 関係者向けZEST SCHEDULE ADMIN開発

**業務内容**

1. フロントエンドのNext.jsと技術スタックを統一し開発チーム全体の開発チーム全体の保守性向上のためTypeScript/Fastify/Prismaを用いて介護事業者向けスケジューリングシステムのRESTful APIを設計・開発し、どのエンジニアでも比較的運用しやすいバックエンド基盤を構築
2. 社内のインフラ運用担当者が少なかったため、Cloud Runを活用したコンテナデプロイやAlloy DBでのSQLオペレーションも兼任し、フルスタックな開発運用体制に貢献

**使用技術**

- 言語・フレームワーク：`TypeScript` `Node.js` `Fastify` `Prisma`
- Google Cloudサービス：`Cloud Run` `Alloy DB`
- SaaS：`GitHub` `GitHub Actions`

### クラスメソッド株式会社(正社員：2022/3 - 2025/6)

参画したプロジェクトが多いため、以下で主要なもののみ個別で記載します。

#### SaaSログ連携・保管コンテナシステム設計構築 (2024/9 - 2025/6)

**概要**：SaaS から出力されるログを定期的に AWS にアップロードし、監査で使用するためのログ形式に加工するコンテナインフラ/アプリを設計・構築・開発

**役割**：プロジェクトマネージャー(3名チーム)/バックエンドエンジニア

**業務内容**

1. 3名チームのリーダーとして技術選定から実装までの全工程を主導し、メンバーの技術レベルに応じたタスク配分と週次定例による進捗管理を実施
2. タイムアウト制限を回避しつつ運用負荷を最小限にするためECS Fargateをインフラ/アプリの両面で設計・構築し、SaaSログの定期取得と加工処理を自動化
3. マルチテナント環境での設定差分管理のためCloudFormation/SAMでIaC化し、パラメータファイルによる環境別デプロイを実現
4. ログ欠損による業務影響を防ぐためStep Functionsの自動リトライ機構とCloudWatch Alarmsによる監視を設計・構築し、障害時の自動復旧を確立

**使用技術**

- AWS サービス：`VPC` `ECR` `ECS(Fargate)` `Lambda(Python)` `SQS` `SNS` `S3` `CloudWatch (Alarm・Logs)` `EventBridge` `Step Functions`
- IaC： `CloudFormation` `SAM`
- SaaS： `GitHub`

#### AI-Starter内製開発(2024/1 - 2025/6)

**概要**：生成AIを活用した自社SaaSチャットボットアプリ基盤を設計・開発

**役割**：生成AIエンジニア/インフラエンジニア

**参考URL**：[生成AI環境構築サービス「AI\-Starter」 \| サービス \| クラスメソッド株式会社](https://classmethod.jp/services/generative-ai/ai-starter/)

**業務内容**

1. React.jsアプリと技術スタックを統一し保守性を向上させるためCDK（TypeScript）でIaCを刷新
2. 運用負荷削減のためApp Runner/DynamoDB/Bedrock/Kendra/S3/Secrets Managerを用いたサーバレスアーキテクチャを設計・構築
3. 要件に応じた構成パターンの提供を実現するためCDKのコンストラクト分割を実装すると共に、デプロイ作業を効率化するためCDKメタデータ削除及びパラメータ最適化がされたCloudFormationを生成する標準化されたデプロイ手法を確立
4. 障害発生時の迅速な対応のためCloudWatch Alarmにて5xxエラー時及びメトリクスフィルターを用いたエラーログ出力時のアラートを定義し、SNS/ChatbotでSlackに通知される仕組みを実装

**使用技術**

- AWS サービス：`WAF` `App Runner` `DynamoDB` `Secrets Manager` `Lambda(Node.js)` `Bedrock` `Kendra` `S3`
- IaC： `CDK(Typescript)`

#### AIチャットボット設計構築 (2024/9 - 2025/3)

**概要**：生成 AI を活用したOSSである[GenU](https://github.com/aws-samples/generative-ai-use-cases)を用いたチャットボットを構築  

**役割**：プロジェクトマネージャー(3名チーム)/生成AIエンジニア

**業務内容**

1. 3名体制のチームを統括し、顧客要件定義から技術選定、リソース配分、進捗管理まで一貫してマネジメント
2. お客様の業務内容に適した生成AIユースケース選定のためGenUを提案し、セキュリティ要件を満たすためBedrock Knowledge BaseのRAGシステムをCDKで実装
3. 社内文書に含まれる図表も検索対象にする必要からAdvanced Parsing機能を有効化し、テキストだけでなく視覚的情報も含めた高精度な回答生成を実現
4. 知識レベルの異なる関係者への説明のため生成AI基礎からKendraとの技術比較、検索精度評価のRAGASやBedrock Guardrailの活用方法まで幅広く技術QAに対応

**使用技術**

- AWS サービス：`WAF` `DynamoDB` `Secrets Manager` `Lambda(Node.js)` `Bedrock` `Kendra` `S3`
- IaC： `CDK(Typescript)`

#### 社内生成AIインフラチーム活動(2024/1 - 2025/6)

**概要**：生成 AI 関連の案件に対応する体制作りのため、生成 AI に特化したインフラを専門に部署を跨いだ交流を促進する活動を主導

**役割**：チームリーダー(5名チーム)/生成AIエンジニア

**参考URL**：[40社の支援実績によりAWSの「生成AIコンピテンシー」を取得 \| クラスメソッド株式会社](https://classmethod.jp/news/250619-generative-ai-competency/)

**業務内容**

1. 5名チームのリーダーとして生成AIインフラチームを立ち上げ、メンバーの自主性を重視した運営方針で各自の得意分野での専門性向上を促進
2. 部門間の連携不足解消のため定期交流会を主導し、成功事例の共有とナレッジベース構築により効率的な業務フローを整備
3. 部門内の生成AI知識格差を解消するために定期的なブログ作成/勉強会を企画するとともに、生成AIに関する各種QA対応を積極的に実施
4. AWSコンピテンシー取得要件を満たすため生成AI案件のドキュメント整備と監査対応準備を部門横断で実施し、コンピテンシー取得に貢献

#### RAG システム設計構築 (2023/11 - 2024/3)

**概要**：生成 AI を活用したチャットボットアプリで使用する、社内ドキュメントを検索するための RAG システムを設計・構築

**役割**：生成AIエンジニア/インフラエンジニア

**業務内容**

1. 運用負荷を最小化するため当時まだ実績の少なかったBedrock/Kendra/S3のフルマネージドサービスを組み合わせたサーバレスRAGアーキテクチャを設計・構築
2. インフラ担当者不足に対応するためApp Runnerのオートスケーリングを活用し、NWやOSの運用が不要なAIチャットボット基盤を確立

**使用技術**

- AWS サービス：`WAF` `App Runner` `Bedrock` `Kendra` `S3`
- IaC： `CloudFormation`

#### AWSマルチアカウント管理支援通知集約システム内製開発(2023/8 - 2024/2)

**概要**：複数の AWS アカウントに対する通知設定を一括で付与できる、通知集約システムを構築

**役割**：インフラエンジニア

**参考URL**：[AWSマルチアカウント管理支援 \| クラスメソッド株式会社](https://classmethod.jp/aws/services/multi-account/)

**業務内容**

1. 複数アカウントのセキュリティアラート見逃しを防ぐためSecurity Hub/GuardDutyの通知をEventBridge経由で集約し、Step Functionsで一元管理する構成を実装
2. アカウント追加の度に手動設定する運用負荷を削減するためCDK(TypeScript)でマルチアカウント対応のIaC実装を行い、パラメータ化による効率的なデプロイを実現

**使用技術**

- AWS サービス：`Security Hub` `GuardDuty` `Step Functions` `EventBridge`
- IaC： `CDK(Typescript)`

#### SaaSログ連携・保管サーバレスシステム設計構築(2023/5 - 2024/6)

**概要**：SaaS から出力されるログを定期的に AWS にアップロードし、監査で使用するためのログ形式に加工するサーバレスインフラ/アプリ及びCICDシステムを設計・構築・開発

**役割**：プロジェクトマネージャー(3名チーム)/バックエンドエンジニア

**業務内容**

1. 3名チームのリーダーとして要件定義から運用移管まで一貫して管理し、週次定例とドキュメント整備による品質管理を実施
2. サーバレス構成で運用負荷を最小化するためLambdaをインフラ/アプリの両面で設計・構築し、SaaSログの定期取得と加工処理を自動化
3. 長期的な保守性確保のためPycodeStyle準拠のコーディング規約を策定し、pytestによる品質担保とloggingモジュールによる障害時の原因特定を容易化
4. 複数メンバーでの並行開発を効率化するためGitHub Pull requests/Wiki/Actionsで開発プロセスを標準化し、自動テスト/デプロイでリリース品質を向上

**使用技術**

- AWS サービス：`EventBridge` `Lambda(Python)` `SQS` `SNS` `S3` `CloudWatch (Alarm・Logs)` `DevOps Guru`
- IaC： `CloudFormation` `SAM`
- SaaS： `GitHub` `GitHub Actions`

#### 認証システム用コンテナ基盤技術支援(2022/11 - 2023/6)

**概要**：顧客情報利用のための認証システムにおけるアプリケーションのコンテナ化に伴うインフラ基盤を設計・構築  

**役割**：プロジェクトマネージャー(5名チーム)/インフラエンジニア

**業務内容**

1. 5名チームのリーダーとして顧客との週次定例を主導し、技術的課題の早期発見と解決策の提案により計画通りのプロジェクト完遂を達成
2. アクセス数に応じたスケーリングの要求に対しECS Fargateを設計・構築し、PHPログの用途別振り分けのためFireLensによるログルーティングを実装
3. CI/CD未経験の顧客のためCodePipelineのローリングアップデートとブルー・グリーンの比較検証を実施し、シンプルな構成を重視してローリングアップデートを設計・構築
4. 社内ネットワーク限定アクセスとTLS暗号化要件を満たすため、API Gateway/NLB/ECSのプライベート統合にCloudFront/WAFを組み合わせたセキュアな認証基盤を実現

**使用技術**

- AWS サービス： `VPC` `ELB(ALB・NLB)` `ECS` `EFS` `RDS(Aurora)` `ElastiCache(Redis)` `S3` `CloudFront` `WAF` `ECS(Fargate)` `ECR` `API Gateway` `CodeCommit` `CodeBuild` `CodeDeploy` `CodePipeline` `EventBridge`
- IaC： `CloudFormation`

#### 基幹システム用マルチアカウント基盤技術支援 (2022/7 - 2024/3)

**概要**：部門・プロジェクト単位での権限/環境の分離やガバナンス統一に必要な、社内システム用のマルチアカウント管理基盤の設計・構築に伴う技術支援を実施。

**役割**：プロジェクトマネージャー(3名チーム)/インフラエンジニア

**業務内容**

1. 3名チームのリーダーとして顧客要件のヒアリングと技術課題の整理を実施し、定期的な進捗報告と課題解決策の提案により円滑なプロジェクト推進を実現
2. 部門・プロジェクト単位での権限分離要求に対しControl Tower/Organizationsの設計支援を実施し、セキュリティとガバナンスを統一した管理基盤を実現
3. 各部門が安全にリソース作成できる仕組みのためService Catalogでの標準テンプレート作成を支援し、承認済みリソースのみ展開可能な環境を確立
4. 複数アカウントのログ分析効率化のためWAF/Data Firehose/CloudWatch Logsによる集約基盤の設計支援を行い、インシデント調査時間の短縮を実現

**使用技術**

- AWS サービス： `Control Tower` `Organizations` `Identity Center` `Service Catalog` `WAF` `Data Firehose` `CloudWatch (Logs)`
- IaC： `CloudFormation`
- SaaS： `GitHub`

#### ECサイト用AWS環境構築(2022/6 - 2022/7)

**概要**：新規 EC サイトにおけるランディングページに必要な静的ウェブサイトホスティング基盤を設計・構築

**役割**：インフラエンジニア

**業務内容**

1. 3週間の短納期要求に対しインフラ構築を高速化するためTerraformでIaC化し、CloudFront/S3による高可用性の静的ホスティング基盤を設計・構築
2. 公開前のランディングページ保護のためCloudFront Functions(Node.js)によるBasic認証を開発し、開発段階での不正アクセスを防止
3. 企業ブランディング確立のためRoute 53/ACMでカスタムドメインとHTTPS配信を設定し、信頼性の高いWebサイト環境を実現

**使用技術**

- AWS サービス：`IAM` `CloudFront` `S3` `Lambda(Node.js)` `Route 53` `ACM`
- IaC： `Terraform`

#### CMSインフラ用AWS環境構築(2022/5 - 2022/8)

**概要**：動画サイト構築 CMS 新規導入のためのウェブサイト基盤を設計・構築

**役割**：インフラエンジニア

**業務内容**

1. 2週間の短納期と環境別構成要求に対応するためTerraformでIaC化し、ALB/EC2/RDS/ElastiCacheのCMS基盤を迅速に設計・構築
2. 検証・本番環境の差異による不具合を防ぐためTerraform Moduleで共通部分を抽出し、パラメータのみの変更で環境差分を吸収
3. 夜間のトラフィック減少に着目しLambda/EventBridgeでRDSインスタンスタイプの定期切り替えを自動化し、ランニングコストを削減

**使用技術**

- AWS サービス：`IAM` `VPC` `ELB(ALB)` `EC2` `RDS(MySQL)` `ElastiCache(Redis)` `S3` `Route 53` `ACM` `Lambda(Python)`
- IaC： `Terraform`

### 兼松エレクトロニクス株式会社(正社員：2019/4 - 2022/2)

#### 業務要約

**役割**：インフラエンジニア  

**プロジェクト一覧**

- 基幹システム用vSphere基盤更改(2021/10 - 2022/2): Oracle19c DBサーバの設計・構築
- 情報システム用vSphere基盤更改(2021/10 - 2021/12): RHEL8・Apache2.4環境の構築
- 基幹システム用z/VM基盤更改(2021/6 - 2021/12): SLES12 SP5へのバージョンアップ
- 基幹システム用VIOS基盤更改(2021/1 - 2021/7): WAS9.0.5 APサーバの設計・構築
- 社内コンテナ検証チーム活動(2020/6 - 2022/1): Kubernetes・OpenShift検証環境構築

**業務内容**

1. 基幹システムの老朽化対応のためVMware vSphere/zVM/VIOS上での更改を担当し、Oracle19c/RHEL8/SLES12/WAS9.0.5の設計・構築により安定稼働を継続
2. 社内のコンテナ技術導入推進のためDocker/Kubernetes/OpenShiftの検証チームに参加し、従来の仮想化環境からの移行検討と技術標準の策定に貢献

**使用技術**: Linux(RHEL/SLES), VMware vSphere, Oracle, WebSphere, Apache, Docker, Kubernetes, OpenShift

## 業務外活動

### 個人開発

以下では開発した自作リポジトリの内、主要なものを記載します。

|リポジトリ名|言語・フレームワーク|概要|
|---|---|---|
|[dotfiles](https://github.com/tsukuboshi/dotfiles)|`Bash`|自身の PC セットアップ用の dotfiles|
|[honox-resume-template](https://github.com/tsukuboshi/honox-resume-template)|`TypeScript` `HonoX` `Vite`|Markdown職務経歴書をWebサイトとPDFに変換し自動デプロイするテンプレート|
|[sam-notify-aws-billing](https://github.com/tsukuboshi/sam-notify-aws-billing)|`SAM` `Python`|AWS 利用料金を通知するサーバレスシステムコード|
|[sam-ai-cloud-engineer](https://github.com/tsukuboshi/sam-ai-cloud-engineer)|`SAM` `Python`|Amazon Bedrock を活用し構成図を CloudFormation テンプレートとパラメータシートに変換するサーバレスシステムコード|
|[nextjs-mastra-mcp-with-aws](https://github.com/tsukuboshi/nextjs-mastra-mcp-with-aws)|`CDK` `TypeScript`|AWS とMastraで実装したMCP Serverを呼び出すAIエージェント|
|[gas-count-schedule-time](https://github.com/tsukuboshi/gas-count-schedule-time)|`Apps Script` `TypeScript`|Googleカレンダーの予定から色ごとに工数をカウントし集計するアプリコード|
|[sam-bedrock-kb-aurora-rag](https://github.com/tsukuboshi/sam-bedrock-kb-aurora-rag)|`SAM` `Python`|Amazon Aurora と Amazon Bedrock Knowledge Bases を用いた RAG システムデプロイするためのコード|
|[terraform-microservices-template](https://github.com/tsukuboshi/terraform-microservices-template)|`Terraform`|AWS を用いたマイクロサービス構成用 Terraform テンプレート|

### ブログ投稿

#### DevelopersIO

2022/3から2025/6までに、100本以上の記事を作成していました。代表的な記事は以下の通りです。

- [AWS入門ブログリレー2024〜Amazon Bedrock編〜](https://dev.classmethod.jp/articles/introduction-2024-aws-bedrock/)
- [CloudFormation一撃で作るAWS料金通知ツール(Email/Slack/LINE対応)](https://dev.classmethod.jp/articles/notify-aws-billing-for-cloudformaiton/)
- [Knowledge Bases for Amazon Bedrock (with OpenSearch Serverless)をSAMで実装してみた](https://dev.classmethod.jp/articles/sam-knowledge-base-for-bedrock-with-oss/)
- [Kendraのアクセスコントロール設定をEntra IDのOpen ID Connectを用いて有効化してみた](https://dev.classmethod.jp/articles/kendra-sharepoint-entraid-oidc/)
- [ECSとCodePipelineのブルー/グリーンデプロイ構成をCDKで実装してみた](https://dev.classmethod.jp/articles/cdk-ecr-ecs-bluegreen-deployment/)
- [FireLens(Fluent Bit)におけるログルーティングの仕組みについて調査してみた](https://dev.classmethod.jp/articles/ecs_firelens_tag/)
- [ECS Service ConnectをTerraformでデプロイしてみた](https://dev.classmethod.jp/articles/ecs-service-connect-terraform/)
- [CloudFormationでAWS WAFのカウントモードとブロックモードを切り替えてみた](https://dev.classmethod.jp/articles/cfn-create-waf-count-block-switch/)
- [NLB/GWLB/CLBの作成を禁止するIAMポリシーを作ってみた](https://dev.classmethod.jp/articles/deny-nlb-glb-clb-iam-policy/)
- [TerraformでCloudFront Functionsを環境ごとに有効化/無効化してみた](https://dev.classmethod.jp/articles/cloudfront-functions-per-env-terraform/)

#### Zenn

2023/5から現在まで投稿している主要のブログサイトになります。代表的な記事は以下の通りです。

- [Macの環境をdotfilesでセットアップしてみた改](https://zenn.dev/tsukuboshi/articles/6e82aef942d9af)
- [Google Calenderの予定をTypeScriptを用いて色別で工数集計してみた](https://zenn.dev/tsukuboshi/articles/31c95d863d8896)
- [MCP Serverを呼び出すAIエージェントをMastra、Next.js、AWS CDKで実装してみた](https://zenn.dev/tsukuboshi/articles/nextjs-mastra-mcp-with-aws)
- [Markdownで書いた職務経歴書を良い感じのWebサイトとPDFに自動変換するツールを作ってみた](https://zenn.dev/tsukuboshi/articles/honox-resume)
- [Claude Codeとghコマンドで作るカスタムスラッシュコマンドn選](https://zenn.dev/tsukuboshi/articles/claude-code-custom-slash-commands)

### イベント登壇

#### [Mita.ts #5](https://mitats.connpass.com/event/340678/)：Mastraに入門してみた 〜AWS CDKを添えて〜

- [Mastraに入門してみた 〜AWS CDKを添えて〜 - Speaker Deck](https://speakerdeck.com/player/c5f37701df3a4d46a3f4ea1e55d2223a)

#### [Classmethod AI Talks(CATs) #14](https://cats.doorkeeper.jp/events/180830)：AWSエンジニアに捧ぐLangChainの歩き方

- [AWSエンジニアに捧ぐLangChainの歩き方 - Speaker Deck](https://speakerdeck.com/player/8c6afd2c50c34c189d72892eebf4c2ae)
- [AWSエンジニアに捧ぐLangChainの歩き方 - YouTube](https://www.youtube.com/embed/AJKS7i67Sxg?si=sFiaMmE_17lAaWO8)

#### [Toranomon Tech Hub #2](https://toranomon-tech-hub.connpass.com/event/337629/)：世界の中心でApp Runnerを叫ぶ 〜Aurora DSQLを添えて〜

- [世界の中心でApp Runnerを叫ぶ 〜Aurora DSQLを添えて〜 - Speaker Deck](https://speakerdeck.com/player/46b7da3d0de64407bdaf9f1226040a21)

#### [JAWS FESTA 2024 in 広島](https://jawsfesta2024.jaws-ug.jp/)：Amplify Gen 2ではじめる 生成AIアプリ開発入門

- [Amplify Gen 2ではじめる 生成AIアプリ開発入門 - Speaker Deck](https://speakerdeck.com/player/98e6569af2b24e4ebff41b46dc4d253a)

#### [Classmethod Odyssey](https://classmethod.connpass.com/event/322685/)：AWSで構築するパターン別RAG構成解説

- [AWSで構築するパターン別RAG構成解説 - Speaker Deck](https://speakerdeck.com/player/2707682b444841d19d18771759abc78e)
- [AWSで実現するRAG構成！Retrieverの種類と最適なインフラパターン解説 - YouTube](https://www.youtube.com/embed/QPhGs0iwBR8?si=_DFt38cwSZKl0bvf)

#### [Bedrock Claude Night 2](https://jawsug-ai.connpass.com/event/319748/)：AWS構成図からCloudFormationとパラメータシートを自動生成するシステムを作ってみた

- [AWS構成図からCloudFormationとパラメータシートを自動生成するシステムを作ってみた - Speaker Deck](https://speakerdeck.com/player/1464a901f9fb4e2e89fda1fa85ab6471)

#### [JAWS-UG東京 ランチタイムLT会 #11](https://jawsug.connpass.com/event/316451/)：5分で分かる(かもしれない)Vector engine for OpenSearch Serverless

- [5分で分かる(かもしれない)Vector engine for OpenSearch Serverless - Speaker Deck](https://speakerdeck.com/player/aaa0830e33354ea6a63b8322be7e08bf)

#### [JAWS-UG朝会 #55](https://jawsug-asa.connpass.com/event/301827/)：君はApplication Composerというサービスを知っているか

- [君はApplication Composerというサービスを知っているか - Speaker Deck](https://speakerdeck.com/player/209b17ab0ec7448da834f4df887d0652)

#### [JAWS-UG CDK支部 #12](https://jawsug-cdk.connpass.com/event/307989/)：CDKをCloudFormationテンプレートとして利用する際の注意点n選

- [CDKをCloudFormationテンプレートとして利用する際の注意点n選 - Speaker Deck](https://speakerdeck.com/player/eb548fa38dd745969c32ccc138cced66)

#### [JAWS-UG朝会 #51](https://jawsug-asa.connpass.com/event/291917/)：インフラエンジニアのためのLambda実践入門

- [インフラエンジニアのためのLambda実践入門 - Speaker Deck](https://speakerdeck.com/player/f541cbd494e941558827ec87039ebfe4)

#### [DevelopersIO 2023](https://event.classmethod.jp/developers-io/2023)：AWSとGitHubを用いたパターン別CI/CD構成解説

- [AWSとGitHubを用いたパターン別CI/CD構成解説 - Speaker Deck](https://speakerdeck.com/player/13ed26fb607a41d598f64b0b899dd0da)
- [AWS基盤でのCI/CD構成を徹底解説！CodeシリーズとGitHubの使い分けも解消 - YouTube](https://www.youtube.com/embed/nJ-eEgfbjG8?si=CiEVatkJa5fNdYqC)

#### [JAWS-UG朝会 #39](https://jawsug-asa.connpass.com/event/255874/)：(今更ながら)AWSのコンテナサービスについてざっくりまとめてみる

- [(今更ながら)AWSのコンテナサービスについてざっくりまとめてみる - Speaker Deck](https://speakerdeck.com/player/bac50c7f2ab44ab5a94c80f82883334b)

#### [JAWS-UG CLI専門支部 #273R](https://jawsug-cli.connpass.com/event/253108/)：LambdaとLine Messaging APIで湯婆婆botを作ってみた

- [LambdaとLine Messaging APIで湯婆婆botを作ってみた - Speaker Deck](https://speakerdeck.com/player/9c9d25fecd894b9b845063e50662b5ea)

#### [DevelopersIO 2022](https://dev.classmethod.jp/news/devio-2022/)：AWS初心者に捧ぐコスト可視化のススメ

- [AWS初心者に捧ぐコスト可視化のススメ - Speaker Deck](https://speakerdeck.com/player/6864a287e4074215b7f179716df7a0b4)
- [AWS初心者に捧ぐコスト可視化のススメ - YouTube](https://www.youtube.com/embed/KWBxZIyDUJY?si=LkuNB641YEB0DF5M)

#### [AKIBA.AWS ONLINE #08](https://dev.classmethod.jp/news/akiba-aws-220523/)：それ、t2.micro選んで大丈夫？

- [それ、t2.micro選んで大丈夫？ - Speaker Deck](https://speakerdeck.com/player/d12345c2b1f94f7fb6626de0d7b81211)

#### [JAWS-UG CLI専門支部 #256M](https://jawsug-cli.connpass.com/event/243629/)：CLI専門支部に参加したらAWSエンジニアに転職できた件について

- [CLI専門支部に参加したらAWSエンジニアに転職できた件について - Speaker Deck](https://speakerdeck.com/player/19623bacacf44d4d8567255085941c1b)

### 特筆事項

#### Software Design 2024年11月号寄稿

**概要**：「第1特集 新世代の開発スタイル はじめてのAI駆動開発」内の「第4章：Infrastructure as Codeで生成AIを活用するアーキテクチャ図⇔IaCコードの変換も自由自在」を寄稿

**参考URL**：[Software Design 2024年11月号 \| 技術評論社](https://gihyo.jp/magazine/SD/archive/2024/202411)

#### JAWS-UG 茨城運営

**概要**：JAWS-UG茨城の初期メンバーとして2024/11からの立ち上げに貢献し、運営メンバーとして活動中

**参考URL**：[JAWS\-UG 茨城 \- connpass](https://jawsug-ibaraki.connpass.com/)
