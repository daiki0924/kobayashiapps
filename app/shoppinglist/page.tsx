import Link from "next/link"

function ShoppingListPage() {
    return (
      <main>
        <h1>買い物リスト - まとめて買い物メモ</h1>

        <p>
          買い物リストは kobayashi daiki が提供する、買い物の予定をまとめて管理するためのアプリです。
          このページは買い物リストの公式ホームページです。
        </p>

        <section>
          <h2>買い物リストについて</h2>
          <p>
            買い物リストは、買う予定の商品をグループに分けて登録し、購入済みをチェックしながら
            買い物ができるアプリです。よく買う商品は入力履歴からすばやく再登録できます。
          </p>
          <p>
            アカウント登録やログインは不要です。
            入力したデータはすべて端末内に保存され、外部のサーバーへ送信されることはありません。
          </p>
          <p>対応端末: iPhone（iOS 18.0 以上）</p>
        </section>

        <section>
          <h2>主な機能</h2>
          <ul>
            <li>商品の追加・編集・複製・削除・並び替え、購入済みのチェック</li>
            <li>グループ分け（追加・名称変更・並び替え・折りたたみ・削除）</li>
            <li>数量と単位の入力（定義済みの単位と独自の単位、クイック入力、+/- ボタン）</li>
            <li>入力履歴からの候補表示</li>
            <li>ホーム画面ウィジェット（未購入の商品を表示し、ウィジェットから購入済みにチェック）</li>
            <li>外観（システム / ライト / ダーク）や購入済みの表示切替などの設定</li>
          </ul>
        </section>

        <section>
          <h2>関連リンク</h2>
          <ul>
            <li>
              <Link href="/shoppinglist/privacy">プライバシーポリシー</Link>
            </li>
            <li>
              <Link href="/shoppinglist/support">サポートページ</Link>
            </li>
            <li>
              <Link href="/">トップページへ戻る</Link>
            </li>
          </ul>
        </section>
      </main>
    )
  }

  export default ShoppingListPage
