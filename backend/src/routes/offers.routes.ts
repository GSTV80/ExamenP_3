import { Router } from 'express';
import { OffersController } from '../controllers/offers.controller.ts';

export class OffersRoutes {
  static get router(): Router {
    const router = Router();
    const offersController = new OffersController();

    router.post('/', offersController.createOffer);
    router.get('/', offersController.getAvailableOffers);

    return router;
  }
}