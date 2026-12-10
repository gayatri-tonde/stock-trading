export default function ButtonActions() {
  return (
    <div
      class="modal fade"
      id="BuyModal"
      tabindex="-1"
      aria-labelledby="BuyModalLabel"
      aria-hidden="true"
    >
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h1 class="modal-title fs-5" id="BuyModalLabel">
              Buy
            </h1>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <form>
              <div class="mb-3">
                <label for="qty" class="col-form-label">
                  Qty:
                </label>
                <input type="number" class="form-control" id="qty" />
              </div>
              <div class="mb-3">
                <label for="price" class="col-form-label">
                  Price:
                </label>
                <input type="number" class="form-control" id="price" />
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-primary">
              Buy
            </button>
            <button
              type="button"
              class="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
