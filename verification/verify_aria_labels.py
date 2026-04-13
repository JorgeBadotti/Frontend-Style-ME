from playwright.sync_api import sync_playwright, expect

def verify_aria_labels():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={'width': 375, 'height': 812}) # Mobile viewport
        page = context.new_page()

        # 0. Login Flow
        print("Logging in...")
        page.goto("http://localhost:3000/#/login")

        # Click login button
        login_btn = page.locator('button[type="submit"]', has_text="Login")
        login_btn.click()

        # Wait for navigation to Home
        # expect(page).to_have_url("http://localhost:3000/#/home", timeout=10000)
        # Or wait for an element on Home screen
        expect(page.locator("text=Style Me")).to_be_visible()
        print("✅ Logged in")

        # 1. Profile Screen
        print("Verifying Profile Screen...")
        page.goto("http://localhost:3000/#/profile")
        # Wait for avatar edit button
        edit_avatar_btn = page.locator('button[aria-label="Edit avatar"]')
        expect(edit_avatar_btn).to_be_visible()
        print("✅ Edit avatar button found")
        page.screenshot(path="verification/profile_screen.png")

        # 2. Shopping Bag Screen
        print("Verifying Shopping Bag Screen...")
        page.goto("http://localhost:3000/#/bag")

        back_btn = page.locator('button[aria-label="Go back"]').first
        expect(back_btn).to_be_visible()
        print("✅ Go back button found (Shopping Bag)")

        fav_btn = page.locator('button[aria-label="View favorites"]')
        expect(fav_btn).to_be_visible()
        print("✅ View favorites button found")
        page.screenshot(path="verification/shopping_bag_screen.png")

        # 3. Closet Screen
        print("Verifying Closet Screen...")
        page.goto("http://localhost:3000/#/closet")

        back_btn = page.locator('button[aria-label="Go back"]').first
        expect(back_btn).to_be_visible()
        print("✅ Go back button found (Closet)")

        more_btn = page.locator('button[aria-label="More options"]')
        expect(more_btn).to_be_visible()
        print("✅ More options button found")
        page.screenshot(path="verification/closet_screen.png")

        # 4. Wardrobe Grid Screen
        print("Verifying Wardrobe Grid Screen...")
        page.goto("http://localhost:3000/#/closet/category/Tops")

        back_btn = page.locator('button[aria-label="Go back"]').first
        expect(back_btn).to_be_visible()
        print("✅ Go back button found (Wardrobe Grid)")
        page.screenshot(path="verification/wardrobe_grid_screen.png")

        # 5. Look Detail Screen
        print("Verifying Look Detail Screen...")
        page.goto("http://localhost:3000/#/look/look1")

        dislike_btn = page.locator('button[aria-label="Dislike look"]')
        expect(dislike_btn).to_be_visible(timeout=10000)
        print("✅ Dislike look button found")

        like_btn = page.locator('button[aria-label="Like look"]')
        expect(like_btn).to_be_visible()
        print("✅ Like look button found")
        page.screenshot(path="verification/look_detail_screen.png")

        browser.close()

if __name__ == "__main__":
    verify_aria_labels()
