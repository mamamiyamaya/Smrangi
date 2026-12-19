// Supabase 資料庫連線
const projectUrl = "https://idgecnpiklytcruuzphj.supabase.co";
const publishableKey = "sb_publishable_ylKZm2hfxQdfUIt2GB_BCg_bj2KSsgt";

const db = window.supabase.createClient(
    projectUrl,
    publishableKey,
    {
        auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false
        }
    }
);

// 取得留言簿元素
const guestForm = document.getElementById("guestbook-form");
const guestName = document.getElementById("guest-name");
const guestMessage = document.getElementById("guest-message");
const guestList = document.getElementById("guest-list");
const guestStatus = document.getElementById("guest-status");
const guestSubmit = document.getElementById("guest-submit");

// 讀取資料庫中的留言
async function loadMessages() {

    guestList.textContent = "正在讀取山裡的故事……";

    try {
        const { data, error } = await db
            .from("guestbook_messages")
            .select("id, author, message, created_at")
            .order("created_at", { ascending: false })
            .order("id", { ascending: false })
            .limit(100);

        if (error) throw error;

        guestList.replaceChildren();

        // 尚未有任何留言
        if (data.length === 0) {
            const empty = document.createElement("p");
            empty.className = "guest-empty";
            empty.textContent = "等待第一段山裡的故事。";
            guestList.appendChild(empty);
            return true;
        }

        // 顯示每一則留言
        data.forEach(function (item) {

            const entry = document.createElement("article");
            entry.className = "guest-entry";

            const header = document.createElement("div");
            header.className = "guest-entry-header";

            const name = document.createElement("strong");
            name.className = "guest-entry-name";
            name.textContent = item.author;

            const date = document.createElement("time");
            date.className = "guest-entry-date";
            date.dateTime = item.created_at;
            date.textContent = new Date(item.created_at)
                .toLocaleDateString("zh-TW", {
                    timeZone: "Asia/Taipei"
                });

            const message = document.createElement("p");
            message.className = "guest-entry-text";
            message.textContent = item.message;

            header.append(name, date);
            entry.append(header, message);
            guestList.appendChild(entry);

        });

        return true;

    } catch (error) {
        guestList.textContent = "暫時無法讀取留言，請重新整理。";
        console.error(error);
        return false;
    }
}

// 送出留言
guestForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const author = guestName.value.trim();
    const message = guestMessage.value.trim();

    // 檢查是否有填寫內容
    if (!author || !message) {
        guestStatus.textContent = "請填寫名字及留言內容。";
        return;
    }

    // 避免重複送出
    guestSubmit.disabled = true;
    guestSubmit.textContent = "送出中……";
    guestStatus.textContent = "";

    try {
        const { error } = await db
            .from("guestbook_messages")
            .insert({
                author: author,
                message: message
            });

        if (error) throw error;

        // 清空表單
        guestForm.reset();

        guestStatus.textContent = "謝謝你留下這段山裡的回憶！";

        // 重新讀取留言
        await loadMessages();

    } catch (error) {
        guestStatus.textContent = "留言送出失敗，請稍後再試。";
        console.error(error);
    } finally {
        guestSubmit.disabled = false;
        guestSubmit.textContent = "送出留言 →";
    }

});

// 網頁開啟時讀取留言
async function initializeGuestbook() {
    const success = await loadMessages();

    if (success) {
        guestSubmit.disabled = false;
        guestStatus.textContent = "";
    } else {
        guestStatus.textContent = "留言功能暫時無法連線。";
    }
}

initializeGuestbook();